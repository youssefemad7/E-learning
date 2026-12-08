import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Enrollment, EnrollmentStatus } from '../enrollments/enrollment.schema';

import { Course } from '../courses/course.schema';
import { User } from '../users/user.schema';
import { Category } from '../categories/category.schema';

import { Payment, PaymentStatus } from '../payments/payment.schema';

@Injectable()
export class AdminDashboardService {
  constructor(
    @InjectModel(Enrollment.name)
    private readonly enrollmentModel: Model<Enrollment>,

    @InjectModel(Course.name)
    private readonly courseModel: Model<Course>,

    @InjectModel(User.name)
    private readonly userModel: Model<User>,

    @InjectModel(Category.name)
    private readonly categoryModel: Model<Category>,

    @InjectModel(Payment.name)
    private readonly paymentModel: Model<Payment>,
  ) {}

  async getOverview() {
    // Run all independent database queries in parallel.
    const [
      usersResult,
      coursesResult,
      totalCategories,
      activeEnrollments,
      paymentsResult,
    ] = await Promise.all([
      // 1. Users statistics grouped by role.
      this.userModel.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            student: {
              $sum: {
                $cond: [{ $eq: ['$role', 'student'] }, 1, 0],
              },
            },
            instructor: {
              $sum: {
                $cond: [{ $eq: ['$role', 'instructor'] }, 1, 0],
              },
            },
            admin: {
              $sum: {
                $cond: [{ $eq: ['$role', 'admin'] }, 1, 0],
              },
            },
          },
        },
      ]),

      // 2. Courses statistics grouped by status.
      this.courseModel.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            draft: {
              $sum: {
                $cond: [{ $eq: ['$status', 'draft'] }, 1, 0],
              },
            },
            pending_review: {
              $sum: {
                $cond: [{ $eq: ['$status', 'pending_review'] }, 1, 0],
              },
            },
            published: {
              $sum: {
                $cond: [{ $eq: ['$status', 'published'] }, 1, 0],
              },
            },
            rejected: {
              $sum: {
                $cond: [{ $eq: ['$status', 'rejected'] }, 1, 0],
              },
            },
            unpublished: {
              $sum: {
                $cond: [{ $eq: ['$status', 'unpublished'] }, 1, 0],
              },
            },
          },
        },
      ]),

      // 3. Total categories.
      this.categoryModel.countDocuments(),

      // 4. Active enrollments only.
      this.enrollmentModel.countDocuments({
        status: EnrollmentStatus.ACTIVE,
      }),

      // 5. Successful EGP payments statistics.
      this.paymentModel.aggregate([
        {
          $match: {
            status: PaymentStatus.SUCCESSFUL,
            currency: 'EGP',
          },
        },
        {
          $group: {
            _id: null,
            successfulCount: { $sum: 1 },
            successfulTotal: { $sum: '$amount' },
          },
        },
      ]),
    ]);

    // Extract typed aggregation results.
    const usersStats = (
      usersResult as Array<{
        total?: number;
        student?: number;
        instructor?: number;

        admin?: number;
      }>
    )[0];
    const coursesStats = (
      coursesResult as Array<{
        total?: number;
        draft?: number;
        pending_review?: number;

        published?: number;
        rejected?: number;

        unpublished?: number;
      }>
    )[0];
    const paymentsStats = (
      paymentsResult as Array<{
        successfulCount?: number;
        successfulTotal?: number;
      }>
    )[0];

    // 6. Return dashboard overview.
    return {
      users: {
        total: usersStats?.total ?? 0,
        byRole: {
          student: usersStats?.student ?? 0,
          instructor: usersStats?.instructor ?? 0,
          admin: usersStats?.admin ?? 0,
        },
      },

      courses: {
        total: coursesStats?.total ?? 0,
        byStatus: {
          draft: coursesStats?.draft ?? 0,
          pending_review: coursesStats?.pending_review ?? 0,
          published: coursesStats?.published ?? 0,
          rejected: coursesStats?.rejected ?? 0,
          unpublished: coursesStats?.unpublished ?? 0,
        },
      },

      categories: {
        total: totalCategories,
      },

      enrollments: {
        active: activeEnrollments,
      },

      payments: {
        successfulCount: paymentsStats?.successfulCount ?? 0,
        successfulTotal: paymentsStats?.successfulTotal ?? 0,
        currency: 'EGP',
      },
    };
  }
}
