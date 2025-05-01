import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { UserServiceService } from './user-service.service';
import { UserService } from './entities/user-service.entity';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private readonly userService: UserServiceService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: 'thisismysecretforjwttoken',
    });
  }

  async validate(payload: { sub: string }): Promise<UserService | null> {
    const res = await this.userService.findOne(payload.sub);
    return res ?? null;
  }
}
