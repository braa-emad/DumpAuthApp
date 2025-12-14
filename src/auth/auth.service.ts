import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService , soltRounds} from 'src/users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private userservice: UsersService,
    private jwtservice: JwtService,
  ) {}

  async LocalsignIn(signinDto) {

    const user = await this.userservice.findOne(signinDto.email);
    if (!user) throw new UnauthorizedException('wrong email or password');
    const isMatch = await bcrypt.compare(signinDto.password,user.password)
    if (!isMatch)
      throw new UnauthorizedException('wrong email or password');
    const payload = {
      sub: user._id,
      username: user.name,
    };
    return {
      access_token: await this.jwtservice.signAsync(payload),
    };
  }
}
