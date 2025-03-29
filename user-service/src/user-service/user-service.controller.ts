import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Res } from '@nestjs/common';
import { UserServiceService } from './user-service.service';
import { CreateUserServiceDto } from './dto/create-user-service.dto';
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
}
