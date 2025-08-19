import { IsDate, IsDecimal, IsOptional, IsString } from "class-validator";

export class CreateTransactionDto {
  @IsDecimal({ decimal_digits: '2' })
  amount: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsDate()
  date: Date;

  @IsString()
  category: string;
}
