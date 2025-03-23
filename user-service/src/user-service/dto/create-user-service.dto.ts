import { IsEmail, IsNotEmpty } from "class-validator";

export class CreateUserServiceDto {
    @IsNotEmpty()
    id: string;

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
