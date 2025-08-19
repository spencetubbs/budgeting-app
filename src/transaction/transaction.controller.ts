import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { TransactionService } from "./transaction.service";
import { CreateTransactionDto } from "src/data/dto";

@ApiTags('Transaction')
@Controller('transaction')
export class TransactionController {
  constructor(private readonly transactionService: TransactionService) {}

  @Post('create')
  @ApiOperation({ summary: 'Create transaction' })
  async createTransaction(@Body() createTransactionDto: CreateTransactionDto) {
    return this.transactionService.createTransaction(createTransactionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Find all transactions' })
  async getAllTransactions() {
    return this.transactionService.getAllTransactions();
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete transaction by id' })
  async deleteTransaction(@Param('id') id: number) {
    return this.transactionService.deleteTransaction(id);
  }
}
