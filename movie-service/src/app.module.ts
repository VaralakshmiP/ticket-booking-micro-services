import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MovieServiceModule } from './movie-service/movie-service.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConsulService } from './consul/consul.service';
import * as dotenv from 'dotenv';

dotenv.config();

@Module({
  imports: [MovieServiceModule,
    MongooseModule.forRoot(process.env.MONGO_URI as string)
  ],
  controllers: [AppController],
  providers: [AppService, ConsulService],
})
export class AppModule {}
