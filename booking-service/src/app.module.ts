import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BookingServiceModule } from './booking-service/booking-service.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { databaseConfig } from './config/booking-service.config';

@Module({
  
  imports: [BookingServiceModule, SequelizeModule.forRoot({
    ...databaseConfig.development,
    autoLoadModels: true,
    synchronize: true
  })],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
