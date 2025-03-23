import { Module } from '@nestjs/common';
import { BookingServiceService } from './booking-service.service';
import { BookingServiceController } from './booking-service.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { BookingService } from './entities/booking-service.entity';

@Module({
  imports: [SequelizeModule.forFeature([BookingService])],
  controllers: [BookingServiceController],
  providers: [BookingServiceService],
})
export class BookingServiceModule {}
