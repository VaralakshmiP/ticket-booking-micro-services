import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateUserServiceDto {
  @IsNotEmpty()
  _id: string;

  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;

  @IsNotEmpty()
  role: 'user' | 'admin';

  createdAt: Date;

  updatedAt: Date;
}

export class LoginUserDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  password: string;
}
