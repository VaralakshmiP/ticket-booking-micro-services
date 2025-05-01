import { Module } from '@nestjs/common';
import { UserServiceService } from './user-service.service';
import { UserServiceController } from './user-service.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { UserService, UserServiceSchema } from './entities/user-service.entity';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: UserService.name, schema: UserServiceSchema },
    ]),
    JwtModule.register({
      secret: 'thisismysecretforjwttoken',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [UserServiceController],
  providers: [UserServiceService, JwtStrategy],
})
export class UserServiceModule {}
