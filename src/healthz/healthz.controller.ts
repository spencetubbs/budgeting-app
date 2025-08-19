import { Controller, Get } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { HealthzService } from "./healthz.service";
import { ResponseObject } from "src/data";

@ApiTags('Health')
@Controller('healthz')
export class HealthzController {
  constructor(private readonly healthzService: HealthzService) {}

  @Get()
  async healthz(): Promise<ResponseObject> {
    return this.healthzService.healthz();
  }
}
