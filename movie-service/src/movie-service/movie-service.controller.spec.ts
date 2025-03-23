import { Test, TestingModule } from '@nestjs/testing';
import { MovieServiceController } from './movie-service.controller';
import { MovieServiceService } from './movie-service.service';

describe('MovieServiceController', () => {
  let controller: MovieServiceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MovieServiceController],
      providers: [MovieServiceService],
    }).compile();

    controller = module.get<MovieServiceController>(MovieServiceController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
