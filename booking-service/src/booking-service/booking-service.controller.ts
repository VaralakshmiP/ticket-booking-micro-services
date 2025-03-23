import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { BookingServiceService } from './booking-service.service';
import { BookingServiceDto } from './dto/booking-service.dto';

@Controller('booking-service')
export class BookingServiceController {
  constructor(private readonly bookingService: BookingServiceService) {}

  @Post()
  async create(@Body() booking: BookingServiceDto) {
    return await this.bookingService.create(booking);
  }

  @Get()
  async findAll() {
    return await this.bookingService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.bookingService.findOne(id.toString());
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() booking: BookingServiceDto) {
    return await this.bookingService.update(id.toString(), booking);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.bookingService.remove(id.toString());
  }
}
