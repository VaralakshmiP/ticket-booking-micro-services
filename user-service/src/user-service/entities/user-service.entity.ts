
import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

@Schema({collection: 'users'})
export class UserService {
    @Prop({ required: true })
    id: string;

    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop({ required: true })
    role: 'user' | 'admin';

    createdAt: Date;

    updatedAt: Date;
}

// Creating instance of Schema class and export it
export const UserServiceSchema = SchemaFactory.createForClass(UserService);
export type UserServiceDocument = HydratedDocument<UserService>;