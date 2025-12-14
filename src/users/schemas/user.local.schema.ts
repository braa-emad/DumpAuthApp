import { MongooseModule, Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({timestamps: true})
export class LocalUser{
    @Prop({required: true})
    name: string

    @Prop({required: true, unique: true})
    email: string
    
    @Prop({required: true})
    password: string

    @Prop({required: false})
    avatar: string

}
export const LocalUserSchema = SchemaFactory.createForClass(LocalUser)