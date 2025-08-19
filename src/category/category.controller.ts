import { Controller, Get, Post } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { CategoryService } from "./category.service";

@ApiTags('Category')
@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  // @Post('create')
  // @ApiOperation({ summary: 'Create category' })
  // async createCategory() {
  //   return this.categoryService.createCategory();
  // }

  @Get()
  @ApiOperation({ summary: 'Find all categories' })
  async getAllCategories() {
    return this.categoryService.getAllCategories();
  }
}
