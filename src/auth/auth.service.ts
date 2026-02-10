import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { User } from './schemas/user.schema';

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name) private userModel: Model<User>,
        private jwtService: JwtService,
    ) { }

    
    async register(email: string, password: string) {
        const existingUser = await this.userModel.findOne({ email });
        if (existingUser) {
            throw new UnauthorizedException('Email already exists');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await this.userModel.create({
            email,
            password: hashedPassword,
        });

        return {
            id: user._id,
            email: user.email,
        };
    }


    generateTokens(user: User) {
        const accessToken = this.jwtService.sign(
            {
                sub: user._id,
                email: user.email,
                role: user.role,
            },
            { expiresIn: '15m' },
        );

        const refreshToken = this.jwtService.sign(
            { sub: user._id },
            { expiresIn: '7d' },
        );

        return { accessToken, refreshToken };
    }

    
    async login(email: string, password: string) {
        const user = await this.userModel.findOne({ email });
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            throw new UnauthorizedException('Invalid credentials');
        }

        
        const tokens = this.generateTokens(user);

        
        const hashedRefreshToken = await bcrypt.hash(tokens.refreshToken, 10);

        await this.userModel.updateOne(
            { _id: user._id },
            { refreshToken: hashedRefreshToken },
        );

        return tokens;
    }


    async refreshToken(token: string) {
        const payload = this.jwtService.verify(token);

        const user = await this.userModel.findById(payload.sub);
        if (!user || !user.refreshToken) {
            throw new UnauthorizedException();
        }

        const valid = await bcrypt.compare(token, user.refreshToken);
        if (!valid) {
            throw new UnauthorizedException();
        }

        return this.generateTokens(user);
    }
}

