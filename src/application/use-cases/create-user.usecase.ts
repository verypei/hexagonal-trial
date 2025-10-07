import { User } from "src/domain/entities/user.entities";
import { PrismaUserRepository } from "src/infrastructure/adapters/persistences/user.repository.prisma";


export class CreateUserUseCase {
    constructor(private readonly userRepo: PrismaUserRepository) { }

    async execute(name: string, email: string): Promise<User> {
        console.log("execute create user use case");

        const existing = await this.userRepo.findByEmail(email);
        if (existing) throw new Error('Email already exists');

        const user = new User(Date.now(), name, email);
        return this.userRepo.create(user);
    }
}
