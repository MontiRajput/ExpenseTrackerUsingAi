import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateExpenseDto } from "../dto/create-expense.dto";
import { FilterExpensesDto } from "../dto/filter-expenses.dto";
import { Expense } from "../entities/expense.entity";

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private readonly expensesRepository: Repository<Expense>,
  ) {}

  async create(userId: string, dto: CreateExpenseDto): Promise<Expense> {
    const expense = this.expensesRepository.create({
      ...dto,
      userId,
    });

    return this.expensesRepository.save(expense);
  }

  async findAll(
    userId: string,
    filters: FilterExpensesDto,
  ): Promise<Expense[]> {
    const queryBuilder = this.expensesRepository
      .createQueryBuilder("expense")
      .where("expense.userId = :userId", { userId });

    if (filters.category) {
      queryBuilder.andWhere("expense.category = :category", {
        category: filters.category,
      });
    }

    if (filters.startDate) {
      queryBuilder.andWhere("expense.spentAt >= :startDate", {
        startDate: filters.startDate,
      });
    }

    if (filters.endDate) {
      queryBuilder.andWhere("expense.spentAt <= :endDate", {
        endDate: filters.endDate,
      });
    }

    return queryBuilder
      .orderBy("expense.spentAt", "DESC")
      .addOrderBy("expense.createdAt", "DESC")
      .getMany();
  }

  private async getExpenseOrFail(
    userId: string,
    expenseId: string,
  ): Promise<Expense> {
    const expense = await this.expensesRepository.findOne({
      where: { id: expenseId, userId },
    });

    if (!expense) {
      throw new NotFoundException("Expense not found");
    }

    return expense;
  }

  async remove(userId: string, expenseId: string): Promise<void> {
    const expense = await this.getExpenseOrFail(userId, expenseId);
    await this.expensesRepository.remove(expense);
  }
}
