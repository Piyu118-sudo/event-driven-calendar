import { IsString, IsEmail, MinLength } from 'class-validator';

export class AuthDto {
    @IsString()
    @MinLength(6)
    password: string;

    @IsEmail()
    email: string;
}
