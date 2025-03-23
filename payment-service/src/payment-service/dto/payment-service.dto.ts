import { IsNotEmpty, IsOptional } from "class-validator";

export class PaymentServiceDto {
    @IsNotEmpty()
    _id: string;

    @IsNotEmpty()
    bookingId: string;

    @IsNotEmpty()
    userId: string;

    @IsNotEmpty()
    amount: number;

    @IsNotEmpty()
    status: 'initiated' | 'completed' | 'failed';

    @IsNotEmpty()
    paymentMethod: 'credit_card' | 'upi' | 'net_banking';

    @IsOptional()
    createdAt: Date;
}
