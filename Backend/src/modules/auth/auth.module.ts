import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AccessTokenStrategy } from "src/common/strategies/access-token.strategy";
import { RefreshTokenStrategy } from "src/common/strategies/refresh-token.strategy";
import { User } from "./entities/user.entity";
import { AuthController } from "./presentation/auth.controller";
import { AuthService } from "./application/auth.service";

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forFeature([User]), //gives this module access to Repository<User>
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>("JWT_ACCESS_SECRET"),
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, AccessTokenStrategy, RefreshTokenStrategy],
  exports: [AuthService],
})
export class AuthModule {}
