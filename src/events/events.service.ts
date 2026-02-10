import {
    ForbiddenException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Event } from './schemas/event.schema';
import { CreateEventDto } from './dto/create.event.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import dayjs from '../common/config/dayjs.config';

@Injectable()
export class EventsService {
    constructor(
        @InjectModel(Event.name)
        private readonly eventModel: Model<Event>,
        private readonly eventEmitter: EventEmitter2,
    ) { }

    async create(dto: CreateEventDto, userId: string) {
    
        const startUTC = dayjs
            .tz(dto.startDate, dto.timezone)
            .utc()
            .toDate();

        const endUTC = dayjs
            .tz(dto.endDate, dto.timezone)
            .utc()
            .toDate();

        if (endUTC <= startUTC) {
            throw new ForbiddenException('End date must be after start date');
        }

        
        const overlap = await this.eventModel.findOne({
            createdBy: new Types.ObjectId(userId),
            startDate: { $lt: endUTC },
            endDate: { $gt: startUTC },
        });

        if (overlap) {
            throw new ForbiddenException('Event overlaps with existing event');
        }

        const event = await this.eventModel.create({
            title: dto.title,
            description: dto.description,
            startDate: startUTC,
            endDate: endUTC,
            timezone: dto.timezone,
            createdBy: new Types.ObjectId(userId),
        });


        this.eventEmitter.emit('calendar.event.created', {
            eventId: event._id.toString(),
            userId,
            startDate: event.startDate,
        });

        return event;
    }

    async findByUser(userId: string) {
        return this.eventModel.find({
            createdBy: new Types.ObjectId(userId),
        });
    }

    async delete(eventId: string, userId: string) {
        const event = await this.eventModel.findById(eventId);

        if (!event) {
            throw new NotFoundException('Event not found');
        }

        if (event.createdBy.toString() !== userId) {
            throw new ForbiddenException('Not your event');
        }

        return event.deleteOne();
    }
    const startUTC = dto.startDate ? dayjs.tz(startDate, timezone).utc().toDate() : event.startDate;
    const endUTC = dto.endDate ? dayjs.tz(endDate, timezone).utc().toDate() : event.endDate;

    if(endUTC <= startUTC) {
    throw new ForbiddenException('Invalid event time range');
    }
    async getEventsForDay(
        date: string,
        userId: string,
        timezone:string,
    ) {
        const startOfDayUTC = dayjs.tz(date, timezone).startOf('day').utc().toDate();

        const endOfDayUTC = dayjs.tz(date, timezone).endOf('day').utc().toDate();

        const events = await this.eventModel.find({
            createdBy: new Types.ObjectId(userId);
            startDate = { $lte: endOfDayUTC },
            endDate = { $gte: startOfDayUTC },
        });
        return events.map(event => {
            ...event.ObjectId(),
            startDate: dayjs(event.startDate).tz(timezone).format(),
            endDate:dayjs(event.endDate).tz(timezone).format(),
        });
}
import {
    ForbiddenException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Event } from './schemas/event.schema';
import { CreateEventDto } from './dto/create.event.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import dayjs from '../common/config/dayjs.config';
import { endOfDecadeWithOptions } from 'date-fns/fp';

@Injectable()
export class EventsService {
    constructor(
        @InjectModel(Event.name)
        private readonly eventModel: Model<Event>,
        private readonly eventEmitter: EventEmitter2,
    ) { }

    async create(dto: CreateEventDto, userId: string) {
        
        const startUTC = dayjs
            .tz(dto.startDate, dto.timezone)
            .utc()
            .toDate();

        const endUTC = dayjs
            .tz(dto.endDate, dto.timezone)
            .utc()
            .toDate();

        if (endUTC <= startUTC) {
            throw new ForbiddenException('End date must be after start date');
        }

        
        const overlap = await this.eventModel.findOne({
            createdBy: new Types.ObjectId(userId),
            startDate: { $lt: endUTC },
            endDate: { $gt: startUTC },
        });

        if (overlap) {
            throw new ForbiddenException('Event overlaps with existing event');
        }

        
        const event = await this.eventModel.create({
            title: dto.title,
            description: dto.description,
            startDate: startUTC,
            endDate: endUTC,
            timezone: dto.timezone,
            createdBy: new Types.ObjectId(userId),
        });

        
        this.eventEmitter.emit('calendar.event.created', {
            eventId: event._id.toString(),
            userId,
            startDate: event.startDate,
        });

        return event;
    }

    async findByUser(userId: string) {
        return this.eventModel.find({
            createdBy: new Types.ObjectId(userId),
        });
    }

    async delete(eventId: string, userId: string) {
        const event = await this.eventModel.findById(eventId);

        if (!event) {
            throw new NotFoundException('Event not found');
        }

        if (event.createdBy.toString() !== userId) {
            throw new ForbiddenException('Not your event');
        }

        return event.deleteOne();
    }
}
async getEventsForMonth(
    date: string,
    userId: string,
    timezone: string,
) {
    const startOfMonthUTC = dayjs
        .tz(date, timezone)
        .startOf('month')
        .utc()
        .toDate();

    const endOfMonthUTC = dayjs
        .tz(date, timezone)
        .endOf('month')
        .utc()
        .toDate();

    const events = await this.eventModel.find({
        createdBy: new Types.ObjectId(userId),
        startDate: { $lte: endOfMonthUTC },
        endDate: { $gte: startOfMonthUTC },
    });

    return events.map(event => ({
        ...event.toObject(),
        startDate: dayjs(event.startDate).tz(timezone).format(),
        endDate: dayjs(event.endDate).tz(timezone).format(),
    }));
}


}

