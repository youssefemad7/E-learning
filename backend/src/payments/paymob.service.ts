import {
  Injectable,
  BadGatewayException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { isAxiosError } from 'axios';

export interface CreateIntentionInput {
  paymentId: string;
  amount: number;
  currency: string;
  courseTitle: string;
  billingData: {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
  };
}

export interface PaymobTransaction {
  amount_cents: number;
  created_at: string;
  currency: string;
  error_occured: boolean;
  has_parent_transaction: boolean;
  id: number;
  integration_id: number;
  is_3d_secure: boolean;
  is_auth: boolean;
  is_capture: boolean;
  is_refunded: boolean;
  is_standalone_payment: boolean;
  is_voided: boolean;
  order: {
    id: number;
  };
  owner: number;
  pending: boolean;
  source_data: {
    pan: string;
    sub_type: string;
    type: string;
  };
  success: boolean;
}

interface PaymobAuthResponse {
  token: string;
}

interface PaymobOrderResponse {
  id: number;
}

interface PaymobPaymentKeyResponse {
  token: string;
}

@Injectable()
export class PaymobService {
  private readonly baseUrl = 'https://accept.paymob.com/api';
  private readonly logger = new Logger(PaymobService.name);

  private readonly apiKey: string;
  private readonly integrationId: number;
  private readonly iframeId: number;
  private readonly hmacSecret: string;

  private cachedAuthToken?: string;
  private authTokenExpiresAt = 0;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.apiKey = this.configService.getOrThrow<string>('PAYMOB_API_KEY');
    this.integrationId = Number(
      this.configService.getOrThrow<string>('PAYMOB_INTEGRATION_ID'),
    );
    this.iframeId = Number(
      this.configService.getOrThrow<string>('PAYMOB_IFRAME_ID'),
    );
    this.hmacSecret =
      this.configService.getOrThrow<string>('PAYMOB_HMAC_SECRET');

    if (!Number.isInteger(this.integrationId) || this.integrationId <= 0) {
      throw new Error('Invalid PAYMOB_INTEGRATION_ID');
    }

    if (!Number.isInteger(this.iframeId) || this.iframeId <= 0) {
      throw new Error('Invalid PAYMOB_IFRAME_ID');
    }
  }

  // Paymob's legacy API auth token is valid for about one hour.
  // Refresh it slightly early to avoid using a token near expiration.
  private async getAuthToken(): Promise<string> {
    if (this.cachedAuthToken && Date.now() < this.authTokenExpiresAt) {
      return this.cachedAuthToken;
    }

    try {
      const response = await firstValueFrom(
        this.httpService.post<PaymobAuthResponse>(
          `${this.baseUrl}/auth/tokens`,
          { api_key: this.apiKey },
          {
            headers: { 'Content-Type': 'application/json' },
          },
        ),
      );

      if (!response.data?.token) {
        throw new Error('Paymob auth response did not contain a token');
      }

      this.cachedAuthToken = response.data.token;
      this.authTokenExpiresAt = Date.now() + 55 * 60 * 1000;

      return this.cachedAuthToken;
    } catch (error) {
      this.logPaymobError('Paymob authentication request failed', error);
      throw new BadGatewayException('Failed to authenticate with Paymob');
    }
  }

  // Create a legacy Paymob Order + Payment Key and return the hosted iframe URL.
  async createIntention(input: CreateIntentionInput) {
    if (!Number.isInteger(input.amount) || input.amount <= 0) {
      throw new BadRequestException('Invalid payment amount');
    }

    const amountInPiastres = input.amount * 100;
    const authToken = await this.getAuthToken();

    try {
      const orderResponse = await firstValueFrom(
        this.httpService.post<PaymobOrderResponse>(
          `${this.baseUrl}/ecommerce/orders`,
          {
            amount_cents: amountInPiastres,
            currency: input.currency,
            merchant_order_id: input.paymentId,
            items: [
              {
                name: input.courseTitle,
                amount_cents: amountInPiastres,
                description: `Payment for course: ${input.courseTitle}`,
                quantity: 1,
              },
            ],
          },
          {
            headers: {
              Authorization: `Bearer ${authToken}`,
              'Content-Type': 'application/json',
            },
          },
        ),
      );

      const orderId = orderResponse.data?.id;
      if (!orderId) {
        throw new Error('Paymob order response did not contain an order ID');
      }

      const paymentKeyResponse = await firstValueFrom(
        this.httpService.post<PaymobPaymentKeyResponse>(
          `${this.baseUrl}/acceptance/payment_keys`,
          {
            amount_cents: amountInPiastres,
            currency: input.currency,
            order_id: orderId,
            integration_id: this.integrationId,
            billing_data: {
              apartment: 'NA',
              email: input.billingData.email,
              floor: 'NA',
              first_name: input.billingData.firstName,
              street: 'NA',
              building: 'NA',
              phone_number: input.billingData.phoneNumber,
              shipping_method: 'PKG',
              postal_code: 'NA',
              city: 'Cairo',
              country: 'EG',
              last_name: input.billingData.lastName,
              state: 'Cairo',
            },
          },
          {
            headers: {
              Authorization: `Bearer ${authToken}`,
              'Content-Type': 'application/json',
            },
          },
        ),
      );

      const paymentToken = paymentKeyResponse.data?.token;
      if (!paymentToken) {
        throw new Error('Paymob payment-key response did not contain a token');
      }

      const checkoutUrl = new URL(
        `/api/acceptance/iframes/${this.iframeId}`,
        'https://accept.paymob.com',
      );
      checkoutUrl.searchParams.set('payment_token', paymentToken);

      return {
        orderId: String(orderId),
        checkoutUrl: checkoutUrl.toString(),
      };
    } catch (error) {
      this.logPaymobError('Paymob order/payment-key request failed', error);
      throw new BadGatewayException('Failed to create Paymob checkout');
    }
  }

  private logPaymobError(message: string, error: unknown) {
    if (isAxiosError(error)) {
      this.logger.error(
        message,
        JSON.stringify({
          status: error.response?.status,
          response: error.response?.data,
          message: error.message,
        }),
      );
      return;
    }

    this.logger.error(
      message,
      error instanceof Error ? error.stack : String(error),
    );
  }

  // Verify the HMAC signature of a Paymob transaction callback.
  verifyWebhook(transaction: PaymobTransaction, receivedHmac: string): boolean {
    if (
      !transaction ||
      typeof transaction !== 'object' ||
      typeof receivedHmac !== 'string' ||
      !/^[a-fA-F0-9]{128}$/.test(receivedHmac)
    ) {
      return false;
    }

    if (transaction.integration_id !== this.integrationId) {
      return false;
    }

    const sourceData = transaction.source_data;
    const order = transaction.order;

    if (!sourceData || !order) {
      return false;
    }

    const fields = [
      transaction.amount_cents,
      transaction.created_at,
      transaction.currency,
      transaction.error_occured,
      transaction.has_parent_transaction,
      transaction.id,
      transaction.integration_id,
      transaction.is_3d_secure,
      transaction.is_auth,
      transaction.is_capture,
      transaction.is_refunded,
      transaction.is_standalone_payment,
      transaction.is_voided,
      order.id,
      transaction.owner,
      transaction.pending,
      sourceData.pan,
      sourceData.sub_type,
      sourceData.type,
      transaction.success,
    ];

    if (fields.some((field) => field === null || field === undefined)) {
      return false;
    }

    const concatenatedData = fields.map(String).join('');
    const calculatedHmac = createHmac('sha512', this.hmacSecret)
      .update(concatenatedData)
      .digest('hex');

    const calculatedBuffer = Buffer.from(calculatedHmac, 'hex');
    const receivedBuffer = Buffer.from(receivedHmac, 'hex');

    return timingSafeEqual(calculatedBuffer, receivedBuffer);
  }
}
