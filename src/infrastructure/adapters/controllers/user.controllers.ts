import { Controller, Post, Body } from '@nestjs/common';
import { CreateUserUseCase } from '../../../application/use-cases/create-user.usecase';
import { PrismaUserRepository } from '../persistences/user.repository.prisma';


@Controller('users')
export class UserController {
    constructor(private readonly repo: PrismaUserRepository) { }

    @Post()
    async create(@Body() body: { name: string; email: string }) {
        const useCase = new CreateUserUseCase(this.repo);
        return useCase.execute(body.name, body.email);
    }
}
