import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users.service';
import { NextFunction, Request, Response } from 'express';
import { JwtService } from '@nestjs/jwt';
import { jwtConstants } from 'src/auth/contents';

@Injectable()
export class authMidlleware implements NestMiddleware {
  constructor(
    private readonly userservice: UsersService,
    private jwtService: JwtService,
  ) {}
  async use(req: Request, res: Response, next: NextFunction) {
    try {
      const AuthHeader = req.headers['authorization'];
      if (!AuthHeader) throw new UnauthorizedException('unauthorized user');
      console.log(AuthHeader);
      const token = AuthHeader.split(' ')[1];
      if (!token) throw new UnauthorizedException('token not valid');
    } catch (e) {}
  }
}
