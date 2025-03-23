import { Injectable } from '@nestjs/common';
import { NotificationServiceDto } from './dto/notification-service.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { NotificationService, NotificationServiceDocument } from './entities/notification-service.entity';

@Injectable()
export class NotificationServiceService {
  constructor(@InjectModel(NotificationService.name) private readonly notificationModel: Model<NotificationServiceDocument>) { }

  create(notification: NotificationServiceDto): Promise<NotificationServiceDocument> {
    const newNotification = new this.notificationModel(notification);
    return newNotification.save();
  }

  findAll(): Promise<NotificationServiceDocument[]> {
    return this.notificationModel.find().exec();
  }

  findOne(id: string): Promise<NotificationServiceDocument | null> {
    return this.notificationModel.findById(id).exec();
  }

  update(id: string, notification: NotificationServiceDto): Promise<NotificationServiceDocument | null> {
    return this.notificationModel.findByIdAndUpdate(id, notification, { new: true }).exec();
  }

  remove(id: string): Promise<NotificationServiceDocument | null> {
    return this.notificationModel.findByIdAndDelete(id).exec();
  }
}
