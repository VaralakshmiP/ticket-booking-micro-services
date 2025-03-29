import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NotificationServiceModule } from './notification-service/notification-service.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConsulService } from './consul/consul.service';
import * as dotenv from 'dotenv';
import { KafkaService } from './kafka-service/kafka.service';

dotenv.config();

@Module({
  imports: [
    NotificationServiceModule,
    MongooseModule.forRoot(process.env.MONGO_URI as string),
  ],
  controllers: [AppController],
  providers: [AppService, ConsulService, KafkaService],
})
export class AppModule {}
