import { Module } from "@nestjs/common";
import { TransactionController } from "./transaction.controller";
import { TransactionService } from "./transaction.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Category, Transaction } from "src/data/entities";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Transaction,
      Category
    ])
  ],
  controllers: [TransactionController],
  providers: [TransactionService],
})
export class TransactionModule {}
