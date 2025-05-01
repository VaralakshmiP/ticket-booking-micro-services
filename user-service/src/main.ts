import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: '*', // or specify origins: ['http://localhost:3000']
  });
  await app.listen(process.env.PORT ?? Number(process.env.PORT));
}
bootstrap();
