/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import mongoose, { Model } from 'mongoose';
import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserRole } from './user.schema';
import { CreateUserDto } from './create-user.dto';
import { UpdateUserDto } from './update-user.dto';

import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(createUserDto: CreateUserDto): Promise<any> {
    const { email, password } = createUserDto;
    // ✅ 1. check if email exists

    const existingUser = await this.userModel.findOne({ email });
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    // ✅ 2. hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // ✅ 3. create user
    const createdUser = new this.userModel({
      ...createUserDto,
      password: hashedPassword,
    });

    try {
      const savedUser = await createdUser.save();

      // ✅ 4. remove password before return To Client
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password: _, refreshToken: __, ...result } = savedUser.toObject();
      return result;
    } catch (error) {
      if ((error as { code?: number })?.code === 11000) {
        throw new ConflictException('Email already exists');
      }
      throw error;
    }
  }

  async findAll(search?: string, role?: UserRole): Promise<User[]> {
    const filter: {
      role?: UserRole;
      $or?: Array<Record<string, { $regex: string; $options: string }>>;
    } = {};

    if (role) {
      filter.role = role;
    }

    const term = search?.trim();
    if (term) {
      if (term.length > 100) {
        throw new BadRequestException(
          'Search term must be 100 characters or fewer',
        );
      }

      const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      filter.$or = [
        { name: { $regex: escapedTerm, $options: 'i' } },
        { email: { $regex: escapedTerm, $options: 'i' } },
      ];
    }

    return this.userModel
      .find(filter)
      .select(['-password', '-refreshToken'])
      .exec();
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email });
  }
  async findById(id: string): Promise<User | null> {
    return this.userModel
      .findOne({ _id: id })
      .select(['-password', '-refreshToken'])
      .exec();
  }

  async findByIdWithRefreshToken(id: string): Promise<User | null> {
    return this.userModel.findOne({ _id: id }).select(['-password']).exec();
  }
  async updateRefreshToken(
    userId: string,
    hashedRefreshToken: string | null,
  ): Promise<void> {
    await this.userModel
      .findByIdAndUpdate(userId, {
        refreshToken: hashedRefreshToken,
      })
      .exec();
  }

  async update(userId: string, updateUserDto: UpdateUserDto): Promise<any> {
    // 1. Find the target user by ID.
    //    If the user does not exist, throw NotFoundException.

    if (!userId || !mongoose.isValidObjectId(userId)) {
      throw new BadRequestException('Invalid User ID');
    }

    const user = await this.userModel.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // 2. Prevent modifying an Admin account.
    //    An Admin account cannot be edited through this method.
    if (user.role === UserRole.ADMIN) {
      throw new ForbiddenException(
        'You are not allowed to edit this account because this account is Admin account',
      );
    }

    // 3. If email is provided:
    //    - Check if another user already uses this email.
    //    - Exclude the current user's ID from the check.
    //    - Throw ConflictException if the email is taken.

    if (updateUserDto.email) {
      const existingUser = await this.userModel.findOne({
        email: updateUserDto.email,
        _id: { $ne: userId },
      });
      if (existingUser) {
        throw new ConflictException('Email already exists');
      }
      user.email = updateUserDto.email;
    }

    // 4. Prepare the fields that will be updated.
    //    - Only update fields provided in the DTO.
    //    - Do not allow password or refreshToken changes here.

    if (updateUserDto.role === UserRole.ADMIN) {
      throw new ForbiddenException(
        'You are not allowed to change the role to Admin',
      );
    }
    if (updateUserDto.name !== undefined) {
      user.name = updateUserDto.name;
    }

    if (updateUserDto.role !== undefined) {
      user.role = updateUserDto.role;
    }
    if (updateUserDto.isActive !== undefined) {
      user.isActive = updateUserDto.isActive;
    }
    // 5. If isActive is false:
    //    - Set refreshToken to null.
    if (updateUserDto.isActive === false) {
      user.refreshToken = null;
    }
    // 6. Update the user in MongoDB.
    //    - Return the updated document.
    //    - Enable schema validators.
    // 7. Exclude password and refreshToken from the response.
    // 8. Return the updated user.
    try {
      const savedUser = await user.save();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password: _, refreshToken: __, ...result } = savedUser.toObject();
      return result;
    } catch (error) {
      if ((error as { code?: number })?.code === 11000) {
        throw new ConflictException('Email already exists');
      }

      throw error;
    }
  }
}
