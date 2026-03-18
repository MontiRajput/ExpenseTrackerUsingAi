import { ConflictException, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import { getRepositoryToken } from "@nestjs/typeorm";
import * as bcrypt from "bcrypt";
import { Repository } from "typeorm";
import { AuthService } from "./auth.service";
import { User } from "../entities/user.entity";

describe("AuthService", () => {
  let service: AuthService;
  let repository: jest.Mocked<Repository<User>>;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: getRepositoryToken(User),
          useValue: {
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            signAsync: jest.fn().mockResolvedValue("signed-token"),
          },
        },
        {
          provide: ConfigService,
          useValue: {
            get: jest
              .fn()
              .mockImplementation((key: string) =>
                key.includes("REFRESH") ? "7d" : "15m",
              ),
          },
        },
      ],
    }).compile();

    service = moduleRef.get(AuthService);
    repository = moduleRef.get(getRepositoryToken(User));
  });

  it("registers a new user", async () => {
    repository.findOne.mockResolvedValue(null);
    repository.create.mockImplementation((user) => user as User);
    repository.save.mockResolvedValue({
      id: "user-1",
      email: "test@example.com",
      passwordHash: "hash",
    } as User);

    const result = await service.register({
      email: "test@example.com",
      password: "secret123",
    });

    expect(result.user.email).toBe("test@example.com");
    expect(repository.update).toHaveBeenCalled();
  });

  it("throws on duplicate email", async () => {
    repository.findOne.mockResolvedValue({
      id: "user-1",
      email: "test@example.com",
    } as User);

    await expect(
      service.register({
        email: "test@example.com",
        password: "secret123",
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it("throws on invalid login", async () => {
    repository.findOne.mockResolvedValue({
      id: "user-1",
      email: "test@example.com",
      passwordHash: await bcrypt.hash("different", 10),
    } as User);

    await expect(
      service.login({
        email: "test@example.com",
        password: "secret123",
      }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
