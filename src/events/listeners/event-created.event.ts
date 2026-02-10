export class EventCreatedEvent {
    onstructor(
        public readonly eventId: string,
        public readonly userId: string,
        public readonly startTime: Date,
        

    ){}
}