import { Injectable, Logger, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Category, Transaction } from "src/data/entities";
import { CreateTransactionDto } from "src/data/dto";

@Injectable()
export class TransactionService {
  private readonly logger = new Logger(TransactionService.name);

  constructor(
    @InjectRepository(Transaction)
    private readonly transactionRepository: Repository<Transaction>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async createTransaction(createTransactionDto: CreateTransactionDto) {
    const category = await this.categoryRepository.findOneBy({ name: createTransactionDto.category });

    // TODO: implement find or create
    if (!category) {
      throw new NotFoundException('Could not find category');
    }

    const newTransaction = new Transaction();
    newTransaction.amount = createTransactionDto.amount;
    newTransaction.description = createTransactionDto.description;
    newTransaction.date = createTransactionDto.date;
    newTransaction.category = category;

    return await this.transactionRepository.save(newTransaction);
  }

  async getAllTransactions() {
    return this.transactionRepository.find();
  }

  async deleteTransaction(id: number) {
    return this.transactionRepository.delete(id);
  }
}
