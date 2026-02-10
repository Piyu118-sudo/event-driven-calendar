import { OnEvent } from '@nestjs/event-emitter';
import { Injectable } from '@nestjs/common';
import { EventCreatedEvent } from './event-created.event';

@Injectable()
export class EventCreatedListener {
    @OnEvent('calendar-event-created')
    handleEventCreated(payload: EventCreatedEvent) {
        console.log(`Event created : ${payload.eventId} by user ${payload.userId}`,
        );
    }
}

