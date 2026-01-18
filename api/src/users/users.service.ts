import { Injectable } from "@nestjs/common";
import { PrismaService } from "@boilerplate/database";

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany();
  }

  async findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  async findByName(name: string) {
    return this.prisma.user.findUnique({
      where: { name },
    });
  }
}
