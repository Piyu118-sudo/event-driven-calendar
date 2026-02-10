import { OnEvent } from '@nestjs/event-emitter';
import { Injectable } from '@nestjs/common';

@Injectable()
export class EventReminderListener {
    @OnEvent('calendar.event.created')
    handleReminder(payload: any) {
        const reminderTime = new Date(payload.startTime);
        reminderTime.setMinutes(reminderTime.getMinutes() - 10);

        console.log(`Remindar scheduled Time ${reminderTime.toISOString()}`);

    }

    
}