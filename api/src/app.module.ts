import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { GraphQLModule } from "@nestjs/graphql";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { LoggerModule } from "nestjs-pino";
import { ThrottlerModule } from "@nestjs/throttler";
import { MessagingModule } from "@boilerplate/messaging";

import { validate, EnvironmentVariables } from "./config/env.config";
import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { HealthModule } from "./health/health.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate,
    }),
    LoggerModule.forRoot({
      pinoHttp: {
        transport:
          process.env.NODE_ENV !== "production"
            ? { target: "pino-pretty", options: { colorize: true } }
            : undefined,
        level: process.env.LOG_LEVEL || "info",
        autoLogging: true,
        redact: ["req.headers.authorization"],
      },
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000, // 1 minute
          limit: 100, // 100 requests per minute
        },
      ],
    }),
    PrismaModule,
    MessagingModule.forRootAsync({
      useFactory: (
        configService: ConfigService<EnvironmentVariables, true>,
      ) => {
        const awsConfig = configService.get("aws", { infer: true });
        return {
          sns: {
            region: awsConfig?.region ?? "ap-southeast-2",
            endpoint: awsConfig?.endpoint,
            credentials: awsConfig?.accessKeyId
              ? {
                  accessKeyId: awsConfig.accessKeyId,
                  secretAccessKey: awsConfig.secretAccessKey!,
                }
              : undefined,
          },
        };
      },
      inject: [ConfigService],
    }),
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      useFactory: () => ({
        autoSchemaFile:
          process.env.NODE_ENV === "production" ? true : "schema.graphql",
        sortSchema: true,
        playground: true,
        introspection: true,
        context: ({ req }: { req: Request }) => ({ req }),
      }),
    }),
    AuthModule,
    UsersModule,
    HealthModule,
  ],
})
export class AppModule {}
