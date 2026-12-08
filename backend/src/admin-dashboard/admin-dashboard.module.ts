import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { AuthModule } from '../auth/auth.module';

import { AdminDashboardController } from './admin-dashboard.controller';
import { AdminDashboardService } from './admin-dashboard.service';

import { User, UserSchema } from '../users/user.schema';
import { Course, CourseSchema } from '../courses/course.schema';
import { Category, CategorySchema } from '../categories/category.schema';
import { Enrollment, EnrollmentSchema } from '../enrollments/enrollment.schema';
import { Payment, PaymentSchema } from '../payments/payment.schema';

@Module({
  imports: [
    AuthModule,

    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Course.name, schema: CourseSchema },
      { name: Category.name, schema: CategorySchema },
      { name: Enrollment.name, schema: EnrollmentSchema },
      { name: Payment.name, schema: PaymentSchema },
    ]),
  ],

  controllers: [AdminDashboardController],
  providers: [AdminDashboardService],
})
export class AdminDashboardModule {}
