import { Module } from '@nestjs/common';
import { UserServiceService } from './user-service.service';
import { UserServiceController } from './user-service.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { UserService, UserServiceSchema } from './entities/user-service.entity';

@Module({
  imports: [
    MongooseModule.forFeature([{name: UserService.name, schema: UserServiceSchema}])
  ],
  controllers: [UserServiceController],
  providers: [UserServiceService],
})
export class UserServiceModule {}
