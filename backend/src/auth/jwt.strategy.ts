import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
    });
  }

  async validate(payload: { sub: string }) {
    // 1. Find the user using the ID from the JWT payload
    const user = await this.usersService.findById(payload.sub);

    // 2. Check if the user exists
    if (!user) {
      throw new UnauthorizedException('Invalid or expired access token');
    }

    // 3. Check if the user account is active
    if (user.isActive === false) {
      throw new UnauthorizedException('Invalid or expired access token');
    }

    // 4. Return user data from the database
    return {
      userId: String((user as { _id: unknown })._id),
      email: user.email,
      role: user.role,
    };
  }
}
