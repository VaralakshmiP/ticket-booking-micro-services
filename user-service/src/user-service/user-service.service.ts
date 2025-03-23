import { Injectable } from '@nestjs/common';
import { CreateUserServiceDto } from './dto/create-user-service.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserService, UserServiceDocument } from './entities/user-service.entity';

@Injectable()
export class UserServiceService {
  constructor(@InjectModel(UserService.name) private readonly userModel: Model<UserServiceDocument>) { }
  
  create(user: CreateUserServiceDto): Promise<UserServiceDocument> {
    const createdUser = new this.userModel(user);
    return createdUser.save();
  }

  findAll(): Promise<UserServiceDocument[]> {
    return this.userModel.find().exec();
  }

  findOne(id: string): Promise<UserServiceDocument | null> {
    return this.userModel.findById(id).exec();
  }

  update(id: string, user: CreateUserServiceDto): Promise<UserServiceDocument | null> {
    return this.userModel.findByIdAndUpdate(id, user, { new: true }).exec();
  }

  remove(id: string): Promise<UserServiceDocument | null> {
    return this.userModel.findByIdAndDelete(id).exec();
  }
}
