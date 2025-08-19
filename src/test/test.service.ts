import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Test } from "src/data/entities";

@Injectable()
export class TestService {
  private readonly logger = new Logger(TestService.name);

  constructor(
    @InjectRepository(Test)
    private readonly testRepository: Repository<Test>,
  ) {}

  async createTest() {
    const newTest = new Test();
    newTest.value = 'test';
    newTest.isTest = false;

    return await this.testRepository.save(newTest);
  }

  async getAllTests() {
    return this.testRepository.find();
  }
}
