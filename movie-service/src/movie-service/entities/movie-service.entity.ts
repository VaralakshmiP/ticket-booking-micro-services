import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import { Showdetails } from "../dto/movie-service.dto";

@Schema({collection: 'movies'})
export class MovieService {
    @Prop({ required: true })
    id: string;

    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    description: string;

    @Prop({ required: true })
    duration: number; // in minutes

    @Prop({ required: true })
    gender: string[];

    @Prop({ required: true })
    language: string;

    @Prop({ required: true })
    showdetails: Showdetails[];
}

// Creating instance of Schema class and export it
export const MovieServiceSchema = SchemaFactory.createForClass(MovieService);
export type MovieServiceDocument = HydratedDocument<MovieService>;