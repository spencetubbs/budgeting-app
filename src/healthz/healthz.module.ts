import { HttpModule } from "@nestjs/axios";
import { Module } from "@nestjs/common";
import { HealthzController } from "./healthz.controller";
import { HealthzService } from "./healthz.service";

@Module({
  imports: [HttpModule],
  controllers: [HealthzController],
  providers: [HealthzService],
})
export class HealthzModule {}
