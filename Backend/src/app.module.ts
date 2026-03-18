import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "./modules/auth/auth.module";
import { DashboardModule } from "./modules/dashboard/dashboard.module";
import { Expense } from "./modules/expenses/entities/expense.entity";
import { ExpensesModule } from "./modules/expenses/expenses.module";
import { User } from "./modules/auth/entities/user.entity";
import { envValidationSchema } from "./config/env.validation";
import { typeOrmConfig } from "./config/typeorm.config";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
      validationSchema: envValidationSchema,
    }),
    TypeOrmModule.forRootAsync(typeOrmConfig),
    TypeOrmModule.forFeature([User, Expense]),
    AuthModule,
    ExpensesModule,
    DashboardModule,
  ],
})
export class AppModule {}
