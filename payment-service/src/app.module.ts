import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PaymentServiceModule } from './payment-service/payment-service.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { databaseConfig } from './config/payment.config';
import { ConsulService } from './consule/consule.service';

@Module({
  imports: [PaymentServiceModule,  SequelizeModule.forRoot({
    ...databaseConfig.development,
    autoLoadModels: true,
    synchronize: true
  })],
  controllers: [AppController],
  providers: [AppService, ConsulService],
})
export class AppModule {}
