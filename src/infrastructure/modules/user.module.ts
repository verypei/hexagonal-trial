import { Module } from '@nestjs/common';
import { UserController } from '../adapters/controllers/user.controllers';

@Module({
    controllers: [UserController],
})
export class UserModule { }
