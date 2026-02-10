import {
    Controller,
    Post,
    Get,
    Body,
    Req,
    UseGuards,
    Delete,
    Param,
    Query,
} from '@nestjs/common';
import { EventsService } from './events.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

@UseGuards(JwtAuthGuard)
@Controller('events')
export class EventsController {
    constructor(private readonly eventsService: EventsService) { }

    @Post()
    createEvent(@Body() dto: CreateEventDto, @Req() req: any) {
        return this.eventsService.create(dto, req.user.sub);
    }

    @Get('my')
    getMyEvents(@Req() req: any) {
        return this.eventsService.findByUser(req.user.sub);
    }

    @Delete(':id')
    deleteEvent(@Param('id') id: string, @Req() req: any) {
        return this.eventsService.delete(id, req.user.sub);
    }

    @Get('day')
    getDay(
        @Query('date') date: string,
        @Query('timezone') timezone: string,
        @Req() req: any,
    ) {
        return this.eventsService.getEventsForDay(
            date,
            req.user.sub,
            timezone,
        );
    }

    @Get('week')
    getWeek(
        @Query('date') date: string,
        @Query('timezone') timezone: string,
        @Req() req: any,
    ) {
        return this.eventsService.getEventsForWeek(
            date,
            req.user.sub,
            timezone,
        );
    }

    @Get('month')
    getMonth(
        @Query('date') date: string,
        @Query('timezone') timezone: string,
        @Req() req: any,
    ) {
        return this.eventsService.getEventsForMonth(
            date,
            req.user.sub,
            timezone,
        );
    }
    @Patch(':id')
    updateEvent(
        @Param('id') id: string,
        @Body() dto: UpdateEventDto,
        @Req() req:any,
    ) {
        return this.eventsService.update(id, dto, req.user.sub);
    }
}
