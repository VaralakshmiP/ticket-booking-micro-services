import { Module } from '@nestjs/common';
import { PaymentServiceService } from './payment-service.service';
import { PaymentServiceController } from './payment-service.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { PaymentService } from './entities/payment-service.entity';

@Module({
  imports: [SequelizeModule.forFeature([PaymentService])],
  controllers: [PaymentServiceController],
  providers: [PaymentServiceService],
})
export class PaymentServiceModule {}
