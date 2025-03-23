import { Injectable } from '@nestjs/common';
import { PaymentServiceDto } from './dto/payment-service.dto';
import { InjectModel } from '@nestjs/sequelize';
import { PaymentService } from './entities/payment-service.entity';

@Injectable()
export class PaymentServiceService {
  constructor(@InjectModel(PaymentService) private readonly paymentModel: typeof PaymentService) { }

  create(payment: PaymentServiceDto) {
    return this.paymentModel.create({
      bookingId: payment.bookingId,
      userId: payment.userId,
      amount: payment.amount,
      status: payment.status,
      paymentMethod: payment.paymentMethod,
    });
  }

  findAll() {
    return this.paymentModel.findAll();
  }

  findOne(id: string) {
    return this.paymentModel.findOne({where: {_id: id}});
  }

  update(id: string, payment: PaymentServiceDto) {
    return this.paymentModel.update({
      amount: payment.amount,
      status: payment.status,
      paymentMethod: payment.paymentMethod,
    }, {where: {_id: id}});
  }

  remove(id: string) {
    return this.paymentModel.destroy({where: {_id: id}});
  }
}
