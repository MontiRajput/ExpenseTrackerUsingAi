import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Expense } from "src/modules/expenses/entities/expense.entity";

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Expense)
    private readonly expensesRepository: Repository<Expense>,
  ) {}

  async getSummary(userId: string) {
    const expenses = await this.expensesRepository.find({
      where: { userId },
      order: { spentAt: "DESC", createdAt: "DESC" },
      take: 5,
    });

    const totals = await this.expensesRepository
      .createQueryBuilder("expense")
      .select("COUNT(expense.id)", "totalExpenses")
      .addSelect("COALESCE(SUM(expense.amount), 0)", "totalAmount")
      .where("expense.userId = :userId", { userId })
      .getRawOne<{ totalExpenses: string; totalAmount: string }>();

    const currentMonthAmount = await this.expensesRepository
      .createQueryBuilder("expense")
      .select("COALESCE(SUM(expense.amount), 0)", "currentMonthAmount")
      .where("expense.userId = :userId", { userId })
      .andWhere(
        "DATE_TRUNC('month', expense.spentAt) = DATE_TRUNC('month', CURRENT_DATE)",
      )
      .getRawOne<{ currentMonthAmount: string }>();

    const categoryBreakdown = await this.expensesRepository
      .createQueryBuilder("expense")
      .select("expense.category", "category")
      .addSelect("COALESCE(SUM(expense.amount), 0)", "total")
      .where("expense.userId = :userId", { userId })
      .groupBy("expense.category")
      .orderBy("total", "DESC")
      .getRawMany<{ category: string; total: string }>();

    return {
      totalExpenses: Number(totals?.totalExpenses ?? 0),
      totalAmount: Number(totals?.totalAmount ?? 0),
      currentMonthAmount: Number(currentMonthAmount?.currentMonthAmount ?? 0),
      recentExpenses: expenses.map((expense) => ({
        id: expense.id,
        title: expense.title,
        amount: Number(expense.amount),
        category: expense.category,
        spentAt: expense.spentAt,
      })),
      categoryBreakdown: categoryBreakdown.map((item) => ({
        category: item.category,
        total: Number(item.total),
      })),
    };
  }
}
