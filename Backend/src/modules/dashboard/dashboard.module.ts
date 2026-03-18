import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Expense } from "../expenses/entities/expense.entity";
import { DashboardController } from "./presentation/dashboard.controller";
import { DashboardService } from "./application/dashboard.service";

@Module({
  imports: [TypeOrmModule.forFeature([Expense])],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
