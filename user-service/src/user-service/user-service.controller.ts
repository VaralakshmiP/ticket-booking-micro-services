import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
  Res,
  Headers,
  UnauthorizedException,
} from '@nestjs/common';
import { UserServiceService } from './user-service.service';
import {
  CreateUserServiceDto,
  LoginUserDto,
} from './dto/create-user-service.dto';
import { Response } from 'express';
import { ConsulService } from 'src/consul/consul.service';

@Controller('user-service')
export class UserServiceController {
  constructor(private readonly userService: UserServiceService) {}

  @Post()
  async create(@Body() createUserServiceDto: CreateUserServiceDto) {
    return await this.userService.create(createUserServiceDto);
  }

  @Get()
  async findAll() {
    return await this.userService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res: Response) {
    const user = await this.userService.findOne(id.toString());
    if (user == null) {
      res.status(404).send({ message: `User: ${id} does not exists` });
    }
    return res.status(200).send(user);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() user: CreateUserServiceDto) {
    return await this.userService.update(id.toString(), user);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.userService.remove(id.toString());
  }

  @Post('/auth/login')
  async login(@Body() body: LoginUserDto) {
    const res = this.userService.loginUser(body);
    if (res === null) {
      return new UnauthorizedException('Invalid Credentials');
    } else return res;
  }

  @Post('auth/isAuthenticated')
  async isAuthenticated(@Headers('Authorization') header: any) {
    return await this.userService.verifyToken(header);
  }
}
