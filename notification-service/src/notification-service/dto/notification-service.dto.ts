import { IsNotEmpty } from "class-validator";

export class NotificationServiceDto {
    @IsNotEmpty()
    id: string;

    @IsNotEmpty()
    userId: string;

    @IsNotEmpty()
    type: 'booking_confirmation' | 'payment_success';
    
    @IsNotEmpty()
    message: string;
    
    @IsNotEmpty()
    status: 'pending' | 'sent';
}
