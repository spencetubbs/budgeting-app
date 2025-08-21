import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Category } from "src/data/entities";

@Injectable()
export class CategoryService {
  private readonly logger = new Logger(CategoryService.name);

  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  // async createCategory() {
  //   const newCategory = new Category();

  //   return await this.categoryRepository.save(newCategory);
  // }

  async getAllCategories() {
    return this.categoryRepository.find({
      order: {
        name: 'ASC',
      },
    });
  }
}
