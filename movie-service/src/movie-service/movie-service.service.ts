import { Injectable } from '@nestjs/common';
import { MovieServiceDto } from './dto/movie-service.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MovieService, MovieServiceDocument } from './entities/movie-service.entity';

@Injectable()
export class MovieServiceService {
  constructor(@InjectModel(MovieService.name) private readonly movieModel: Model<MovieServiceDocument>) { }

  create(movie: MovieServiceDto): Promise<MovieServiceDocument> {
    const newMovie = new this.movieModel(movie);
    console.log(newMovie, "in service");
    return newMovie.save();
  }

  findAll(): Promise<MovieServiceDocument[]> {
    return this.movieModel.find().exec();
  }

  findOne(id: string): Promise<MovieServiceDocument | null> {
    return this.movieModel.findById(id).exec();
  }

  update(id: string, movie: MovieServiceDto): Promise<MovieServiceDocument | null> {
    return this.movieModel.findByIdAndUpdate(id, movie, {new: true}).exec();
  }

  remove(id: string): Promise<MovieServiceDocument | null> {
    return this.movieModel.findByIdAndDelete(id).exec();
  }
}
