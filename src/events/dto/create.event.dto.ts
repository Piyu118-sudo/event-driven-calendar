export class CreateEventDto {
    title: string;
    startTime: Date;
    endTime: Date;

    isRecurring: boolean;
    recurrenceRule?: 'daily' | 'weekly' | 'monthly';
    recurrenceEndDate: Date;
}