import { Resolver, Query, Args, ID } from "@nestjs/graphql";
import { UseGuards } from "@nestjs/common";
import { User } from "./user.model";
import { UsersService } from "./users.service";
import { GqlAuthGuard } from "../auth/guards/gql-auth.guard";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import { User as UserEntity } from "@boilerplate/database";

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => User, { name: "me" })
  @UseGuards(GqlAuthGuard)
  async me(@CurrentUser() user: UserEntity): Promise<User> {
    return user;
  }

  @Query(() => [User], { name: "users" })
  @UseGuards(GqlAuthGuard)
  async users(): Promise<User[]> {
    return this.usersService.findAll();
  }

  @Query(() => String, { name: "health" })
  health(): string {
    return "OK";
  }

  @Query(() => User, { name: "user", nullable: true })
  @UseGuards(GqlAuthGuard)
  async user(@Args("id", { type: () => ID }) id: string): Promise<User | null> {
    return this.usersService.findById(id);
  }
}
