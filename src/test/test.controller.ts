import { Controller, Get, Post } from "@nestjs/common";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { TestService } from "./test.service";

@ApiTags('Test')
@Controller('test')
export class TestController {
  constructor(private readonly testService: TestService) {}

  @Post('create')
  @ApiOperation({ summary: 'Create test record' })
  async createTest() {
    return this.testService.createTest();
  }

  @Get()
  @ApiOperation({ summary: 'Find all test records' })
  async getAllTests() {
    return this.testService.getAllTests();
  }
}
