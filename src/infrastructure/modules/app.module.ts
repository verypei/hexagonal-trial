import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma.module';
import { UserController } from '../adapters/controllers/user.controllers';
import { PrismaUserRepository } from '../adapters/persistences/user.repository.prisma';

@Module({
    imports: [PrismaModule],
    controllers: [UserController],
    providers: [PrismaUserRepository],
})
export class AppModule { }
