import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

@Schema({ collection: 'notifications' })
export class NotificationService {
    @Prop({ required: true })
    id: string;

    @Prop({ required: true })
    userId: string;

    @Prop({ required: true })
    type: string;

    @Prop({ required: true })
    message: string;

    @Prop({ required: true })
    status: string;
}


// Creating instance of Schema class and export it
export const NotificationServiceSchema = SchemaFactory.createForClass(NotificationService);
export type NotificationServiceDocument = HydratedDocument<NotificationService>;