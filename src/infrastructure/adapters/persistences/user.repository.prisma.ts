import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { User } from '../../../domain/entities/user.entities';
import { UserRepository } from "src/domain/repositories/user.repositories";

@Injectable()
export class PrismaUserRepository implements UserRepository {
    constructor(private prisma: PrismaClient) { }

    async create(user: User): Promise<User> {
        const created = await this.prisma.user.create({
            data: { name: user.name, email: user.email },
        });
        return new User(created.id, created.name, created.email);
    }

    async findByEmail(email: string): Promise<User | null> {
        const found = await this.prisma.user.findUnique({ where: { email } });
        return found ? new User(found.id, found.name, found.email) : null;
    }
}
