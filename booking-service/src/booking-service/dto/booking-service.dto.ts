import { IsNotEmpty, IsOptional } from "class-validator";

export class BookingServiceDto {
    @IsNotEmpty()
    _id: string;

    @IsNotEmpty()
    userId: string;

    @IsNotEmpty()
    showdetailsId: string;

    @IsNotEmpty()
    seats: string[];

    @IsNotEmpty()
    status: 'pending' | 'confirmed' | 'cancelled';

    @IsOptional()
    paymentId?: string;

    createdDate: Date;
}
