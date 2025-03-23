import { Module } from '@nestjs/common';
import { NotificationServiceService } from './notification-service.service';
import { NotificationServiceController } from './notification-service.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { NotificationService, NotificationServiceSchema } from './entities/notification-service.entity';

@Module({
  imports: [
    MongooseModule.forFeature([{name: NotificationService.name, schema: NotificationServiceSchema}])
  ],
  controllers: [NotificationServiceController],
  providers: [NotificationServiceService],
})
export class NotificationServiceModule {}
