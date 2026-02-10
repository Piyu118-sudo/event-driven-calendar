import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Event extends Document {

    @Prop({ required: true })
    title: string;

    @Prop()
    description?: string;

    @Prop({ required: true })
    startTime: Date;

    @Prop({ required: true })
    endTime: Date;

    @Prop({ required: true })
    timezone: string;

    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    createdBy: Types.ObjectId;

    @Prop({ default: 'scheduled' })
    status: 'scheduled' | 'cancelled';
    @Prop({ default: false })
    isRecurring: boolean;   

    @Prop({ enum: ['daily' | 'weekly' | 'monthly'], required: false })
    recurrenceRule?: 'daily' | 'weekly' | 'monthly';

    @Prop()
    recurrenceEndDate?: Date;
}

export const EventSchema = SchemaFactory.createForClass(Event);
