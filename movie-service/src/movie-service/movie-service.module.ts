import { Module } from '@nestjs/common';
import { MovieServiceService } from './movie-service.service';
import { MovieServiceController } from './movie-service.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { MovieService, MovieServiceSchema } from './entities/movie-service.entity';

@Module({
  imports: [
    MongooseModule.forFeature([{name: MovieService.name, schema: MovieServiceSchema}])
  ],
  controllers: [MovieServiceController],
  providers: [MovieServiceService],
})
export class MovieServiceModule {}
