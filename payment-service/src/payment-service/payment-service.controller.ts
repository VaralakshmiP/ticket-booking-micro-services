import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { PaymentServiceService } from './payment-service.service';
import { PaymentServiceDto } from './dto/payment-service.dto';

@Controller('payment-service')
export class PaymentServiceController {
  constructor(private readonly paymentService: PaymentServiceService) {}

  @Post()
  async create(@Body() payment: PaymentServiceDto) {
    return await this.paymentService.create(payment);
  }

  @Get()
  async findAll() {
    return await this.paymentService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.paymentService.findOne(id.toString());
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() payment: PaymentServiceDto) {
    return await this.paymentService.update(id.toString(), payment);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.paymentService.remove(id.toString());
  }
}
