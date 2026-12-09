import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { UserRole } from './user.schema';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsIn([UserRole.STUDENT, UserRole.INSTRUCTOR])
  role?: UserRole;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
