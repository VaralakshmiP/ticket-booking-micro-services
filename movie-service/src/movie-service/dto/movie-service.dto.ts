import { IsNotEmpty } from "class-validator";

export class MovieServiceDto {
    @IsNotEmpty()
    id: string;

    @IsNotEmpty()
    title: string;

    @IsNotEmpty()
    description: string;

    @IsNotEmpty()
    duration: number; // in minutes

    @IsNotEmpty()
    gender: string[];

    @IsNotEmpty()
    language: string;

    @IsNotEmpty()
    showdetails: Showdetails[];
}

export class Showdetails {
    @IsNotEmpty()
    id: string;

    @IsNotEmpty()
    movieId: string;

    @IsNotEmpty()
    cinemaLocation: string;

    @IsNotEmpty()
    startTime: Date;

    @IsNotEmpty()
    availableSeats: number;
}
