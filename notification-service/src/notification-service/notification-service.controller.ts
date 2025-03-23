import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Res } from '@nestjs/common';
import { NotificationServiceService } from './notification-service.service';
import { NotificationServiceDto } from './dto/notification-service.dto';
import { Response } from 'express';

@Controller('notification-service')
export class NotificationServiceController {
  constructor(private readonly notificationService: NotificationServiceService) {}

  @Post()
  async create(@Body() notification: NotificationServiceDto) {
    return await this.notificationService.create(notification);
  }

  @Get()
  async findAll() {
    return await this.notificationService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res: Response) {
    const notification = await this.notificationService.findOne(id.toString());
        if (notification == null) {
            res.status(404).send({ message: `Notification: ${id} does not exists` });
        }
        return res.status(200).send(notification);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() notification: NotificationServiceDto) {
    return await this.notificationService.update(id.toString(), notification);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.notificationService.remove(id.toString());
  }
}
