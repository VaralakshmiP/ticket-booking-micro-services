import { Module } from '@nestjs/common';
import { BookingServiceService } from './booking-service.service';
import { BookingServiceController } from './booking-service.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { BookingService } from './entities/booking-service.entity';
import { KafkaService } from 'src/kafka-service/kafka.service';

@Module({
  imports: [SequelizeModule.forFeature([BookingService])],
  controllers: [BookingServiceController],
  providers: [BookingServiceService, KafkaService],
})
export class BookingServiceModule {}
