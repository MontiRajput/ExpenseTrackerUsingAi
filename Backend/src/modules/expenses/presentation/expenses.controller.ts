import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";
import { GetUser } from "src/common/decorators/get-user.decorator";
import { AccessTokenGuard } from "src/common/guards/access-token.guard";
import { ExpensesService } from "../application/expenses.service";
import { CreateExpenseDto } from "../dto/create-expense.dto";
import { FilterExpensesDto } from "../dto/filter-expenses.dto";

@UseGuards(AccessTokenGuard)
@Controller("expenses")
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Post()
  create(@GetUser("sub") userId: string, @Body() dto: CreateExpenseDto) {
    return this.expensesService.create(userId, dto);
  }

  @Get()
  findAll(@GetUser("sub") userId: string, @Query() filters: FilterExpensesDto) {
    return this.expensesService.findAll(userId, filters);
  }

  @Delete(":id")
  remove(@GetUser("sub") userId: string, @Param("id") id: string) {
    return this.expensesService.remove(userId, id);
  }
}
