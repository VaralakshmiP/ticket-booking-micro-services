import { Injectable } from '@nestjs/common';
import {
  CreateUserServiceDto,
  LoginUserDto,
} from './dto/create-user-service.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  UserService,
  UserServiceDocument,
} from './entities/user-service.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserServiceService {
  constructor(
    @InjectModel(UserService.name)
    private readonly userModel: Model<UserServiceDocument>,
    private readonly jwtService: JwtService,
  ) {}

  create(user: CreateUserServiceDto): Promise<UserServiceDocument> {
    const createdUser = new this.userModel({
      ...user,
      password: bcrypt.hashSync(user.password),
      role: user.role || 'user',
    });
    return createdUser.save();
  }

  findAll(): Promise<UserServiceDocument[]> {
    return this.userModel.find().exec();
  }

  findOne(id: string): Promise<UserServiceDocument | null> {
    return this.userModel.findById(id).exec();
  }

  update(
    id: string,
    user: CreateUserServiceDto,
  ): Promise<UserServiceDocument | null> {
    return this.userModel.findByIdAndUpdate(id, user, { new: true }).exec();
  }

  remove(id: string): Promise<UserServiceDocument | null> {
    return this.userModel.findByIdAndDelete(id).exec();
  }

  async loginUser(body: LoginUserDto): Promise<{ accessToken: string } | null> {
    const userDetails = await this.userModel
      .findOne({ email: body.email })
      .exec();
    if (userDetails !== null) {
      console.log(
        'usedetails ====',
        userDetails,
        body.password,
        bcrypt.compareSync(body.password, userDetails.password),
      );
      if (bcrypt.compareSync(body.password, userDetails.password)) {
        console.log('test =====', userDetails);
        const token = this.jwtService.sign({
          user: userDetails.password,
          sub: userDetails._id,
        });
        console.log('token =====', token);
        return { accessToken: token };
      }
    }
    return null;
  }

  async verifyToken(token: string) {
    try {
      const res = this.jwtService.verify(token);
      return { isAuthenticated: true };
    } catch {
      return { isAuthenticated: false };
    }
  }
}
