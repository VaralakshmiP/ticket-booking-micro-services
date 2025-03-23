import { Controller, Get, Post, Body, Patch, Param, Delete, Put } from '@nestjs/common';
import { MovieServiceService } from './movie-service.service';
import { MovieServiceDto } from './dto/movie-service.dto';

@Controller('movie-service')
export class MovieServiceController {
  constructor(private readonly movieService: MovieServiceService) {}

  @Post()
  async create(@Body() movie: MovieServiceDto) {
    console.log(movie, "in controller");
    return await this.movieService.create(movie);
  }

  @Get()
  async findAll() {
    return await this.movieService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.movieService.findOne(id.toString());
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() movie: MovieServiceDto) {
    return await this.movieService.update(id.toString(), movie);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.movieService.remove(id.toString());
  }
}
