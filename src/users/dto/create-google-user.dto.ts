export class CreateOauthUserDto{
    
    email: string;
    name: string;
    avatar?: string;
    providerId: string;
    oauthRefreshToken: string
}