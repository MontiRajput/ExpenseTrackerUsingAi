import { Test } from "@nestjs/testing";
import { getRepositoryToken } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Expense } from "../entities/expense.entity";
import { ExpensesService } from "./expenses.service";

describe("ExpensesService", () => {
  let service: ExpensesService;
  let repository: jest.Mocked<Repository<Expense>>;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        ExpensesService,
        {
          provide: getRepositoryToken(Expense),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            findOne: jest.fn(),
            remove: jest.fn(),
            createQueryBuilder: jest.fn(),
          },
        },
      ],
    }).compile();

    service = moduleRef.get(ExpensesService);
    repository = moduleRef.get(getRepositoryToken(Expense));
  });

  it("returns user expenses", async () => {
    const getMany = jest
      .fn()
      .mockResolvedValue([
        { id: "expense-1", userId: "user-1", title: "Coffee" } as Expense,
      ]);
    const queryBuilder = {
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      orderBy: jest.fn().mockReturnThis(),
      addOrderBy: jest.fn().mockReturnThis(),
      getMany,
    };
    repository.createQueryBuilder.mockReturnValue(queryBuilder as any);

    const result = await service.findAll("user-1", {});

    expect(result).toHaveLength(1);
  });

  it("applies category and date filters", async () => {
    const getMany = jest.fn().mockResolvedValue([]);
    const queryBuilder = {
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      orderBy: jest.fn().mockReturnThis(),
      addOrderBy: jest.fn().mockReturnThis(),
      getMany,
    };
    repository.createQueryBuilder.mockReturnValue(queryBuilder as any);

    await service.findAll("user-1", {
      category: "Food",
      startDate: "2026-03-01",
      endDate: "2026-03-31",
    });

    expect(queryBuilder.andWhere).toHaveBeenCalledWith(
      "expense.category = :category",
      { category: "Food" },
    );
    expect(queryBuilder.andWhere).toHaveBeenCalledWith(
      "expense.spentAt >= :startDate",
      { startDate: "2026-03-01" },
    );
    expect(queryBuilder.andWhere).toHaveBeenCalledWith(
      "expense.spentAt <= :endDate",
      { endDate: "2026-03-31" },
    );
  });
});
