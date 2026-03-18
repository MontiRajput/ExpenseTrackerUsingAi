import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModuleAsyncOptions } from "@nestjs/typeorm";
import { User } from "src/modules/auth/entities/user.entity";
import { Expense } from "src/modules/expenses/entities/expense.entity";

export const typeOrmConfig: TypeOrmModuleAsyncOptions = {
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => ({
    type: "postgres",
    host: configService.get<string>("DATABASE_HOST"),
    port: configService.get<number>("DATABASE_PORT"),
    username: configService.get<string>("DATABASE_USERNAME"),
    password: configService.get<string>("DATABASE_PASSWORD"),
    database: configService.get<string>("DATABASE_NAME"),
    entities: [User, Expense],
    synchronize: true,
  }),
};
