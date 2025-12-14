import { IsEmail, IsNotEmpty } from "class-validator"

export class loginLocalUserDto{
    @IsNotEmpty()
    @IsEmail()
    email: string
    
    @IsNotEmpty()
    password: string

}