import { Inject, Injectable } from '@nestjs/common';
import { BookingServiceDto } from './dto/booking-service.dto';
import { InjectModel } from '@nestjs/sequelize';
import { BookingService } from './entities/booking-service.entity';

@Injectable()
export class BookingServiceService {
  constructor(@InjectModel(BookingService) private readonly bookingModel: typeof BookingService) { }
  
  create(booking: BookingServiceDto): Promise<BookingService> {
    return this.bookingModel.create({
      userId: booking.userId,
      showdetailsId: booking.showdetailsId,
      seats: booking.seats,
      status: booking.status,
      paymentId: booking.paymentId,
    });
  }

  findAll(): Promise<BookingService[]> {
    return this.bookingModel.findAll();
  }

  findOne(id: string): Promise<BookingService | null> {
    return this.bookingModel.findOne({ where: { _id: id } });
  }

  update(id: string, booking: BookingServiceDto) {
    return this.bookingModel.update({
      showdetailsId: booking.showdetailsId,
      seats: booking.seats,
      status: booking.status,
      paymentId: booking.paymentId,
    }, { where: { _id: id } });
  }

  remove(id: string) {
    return this.bookingModel.destroy({ where: { _id: id } });
  }
}
