import { Body, Controller, Get, HttpCode, HttpStatus, Post, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { loginLocalUserDto } from 'src/users/dto/login-local-user.dto';
@Controller('auth')
export class AuthController {

    constructor(private authservice: AuthService){}

    @HttpCode(HttpStatus.OK)
    @Post('login')
    signIn(@Body() signInDto: loginLocalUserDto){
        return this.authservice.LocalsignIn(signInDto);
    }
    @UseGuards(AuthGuard)
    @Get('profile')
    getProfile(@Request() req){
        return req.user; // but this into service because we only gonna use id and username in the JWT and no email
    }
    
}
