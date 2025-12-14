import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-local-user.dto';
import { CreateOauthUserDto } from './dto/create-google-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { LocalUser } from 'src/users/schemas/user.local.schema';
import * as bcrypt from 'bcrypt';

export const soltRounds = 10;

@Injectable()
export class UsersService {
  //  require authentication and authorization
  constructor(
    @InjectModel(LocalUser.name) private UserModle: Model<LocalUser>,
  ) {}
  findOne(email) {
    const user = this.UserModle.findOne({ email });
    return user;
  }
  getProfile(id) {
    // get his token from the request
    // check if the token is valid
    // get user id from this token
    // get this user info form the DB
    // return email and username and avatar if it exists or use the default one
    return 'get profile';
  }
  getUserById(id: string) {
    // bug cases   wrong id, wrong token id, deleted account but the token is valid
    const user = this.UserModle.findById(id).select('name avatar');
    return user;
    // validte id
    // check if this user is exists
    // return the user public info
  }
  async signUp(User: CreateUserDto) {
    const email = User.email;
    const user = await this.UserModle.findOne({ email });
    if (user) throw new BadRequestException('Email already in use');
    // email verify
    // hash the password
    const hashedPassword = await bcrypt.hash(User.password, soltRounds);
    User.password = hashedPassword;
    const newUesr = new this.UserModle(User);
    return newUesr.save();

    // validate input with dto
    // check if this user exists
    // verify his email (save his info  and make a prop with not yet and after veify change it to verified)
    // save his information
    // redirect to login page
  }
  oauthSignUp(user: CreateOauthUserDto) {
    // check if user exists by email
    // if exists, return login token
    // else, create user with verified = true
    // save oauthRefreshToken if you need it
    // generate JWT
    return 'oauth sign up';
  }
  async updateUser(id: string, updateddata: UpdateUserDto, user) {
    // required authentication and authorization
    const {password, ...safeUpdatedData} = updateddata as any;
    if (user.sub != id) throw new UnauthorizedException('Unauthorized');
    const updatedUserData = await this.UserModle.findByIdAndUpdate(
      id,
      safeUpdatedData,
      { new: true },
    );

    return updatedUserData;
  }
  async updatePassword(id: string, updatedpassword: UpdatePasswordDto, user) {
    // required authentication and authorization
    if (user.sub != id) throw new UnauthorizedException('Unauthorized');
    const User = await this.UserModle.findOne(user.email);
    if(!User) throw new NotFoundException("User not found");
    const isMatch = await bcrypt.compare(updatedpassword.oldpassword,User.password)
    if (!isMatch)
      throw new BadRequestException('password is wrong try another one');
    const hashedPassword = await bcrypt.hash(
      updatedpassword.newpassword,
      soltRounds,
    );
    User.password = hashedPassword;
    return User.save();
    // is this user authenticated?
    // is this his id?
    // is the old password right?
    // change password
  }
  async deleteUser(id: string, user) {
    if (user.sub != id) throw new UnauthorizedException('Unauthorized');
    const User = await this.UserModle.findByIdAndDelete(id);
    return User;
    // required authentication and authorization // middleware for authentication and middle ware for authorization
    // validate id
    // check user id
    // make his token expired
    // delete user record
  }
}
