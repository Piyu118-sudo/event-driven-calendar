import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('register')
    register(@Body() dto: AuthDto) {
        return this.authService.register(dto.email, dto.password);
    }

    @Post('login')
    login(@Body() dto: AuthDto) {
        return this.authService.login(dto.email, dto.password);
    }
    @Post('refresh')
    refresh(@Body('refreshToken') token: string) {
        return this.authService.refreshToken(token);
    }
}
