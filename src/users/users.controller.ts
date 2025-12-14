import {
  Controller,
  Get,
  Patch,
  Post,
  Delete,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateOauthUserDto } from './dto/create-google-user.dto';
import { CreateUserDto } from './dto/create-local-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { Public } from 'src/auth/public.decorator';

@UseGuards(AuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly userservice: UsersService) {}

  @Get('me')
  getProfile(@Request() req) {
    return this.userservice.getProfile(req.user.id);
  }
  @Get(':id')
  getUserById(@Param('id') id: string) {
    return this.userservice.getUserById(id);
  }
  @Public()
  @Post('oauth')
  oauthSignUp(@Body() createoauthuserDto: CreateOauthUserDto) {
    return this.userservice.oauthSignUp(createoauthuserDto);
  }
  @Public()
  @Post('signup')
  signUp(@Body() createuserDto: CreateUserDto) {
    return this.userservice.signUp(createuserDto);
  }
  @Patch(':id')
  updateUser(
    @Param('id') id: string,
    @Body() updateuserDto: UpdateUserDto,
    @Request() req,
  ) {
    return this.userservice.updateUser(id, updateuserDto, req.user);
  }
  @Patch(':id/password')
  updatePassword(
    @Param('id') id: string,
    @Body() updatepasswordDto: UpdatePasswordDto,
    @Request() req
  ) {
    return this.userservice.updatePassword(id, updatepasswordDto, req.user);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: string, @Request() req) {
    return this.userservice.deleteUser(id, req.user);
  }
}
