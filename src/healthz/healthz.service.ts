import { HttpStatus, Injectable, Logger } from "@nestjs/common";
import { ResponseObject } from "src/data";

@Injectable()
export class HealthzService {
  private readonly logger = new Logger(HealthzService.name);
  private readonly healthCheckObject: ResponseObject = new ResponseObject(
    HttpStatus.OK,
    '༼ つ ◕_◕ ༽つ Have some internet!',
    {
      version: process.env.APP_VERSION_NUMBER,
      commit: process.env.APP_COMMIT,
    }
  )

  constructor() {}

  // eslint-disable-next-line @typescript-eslint/require-await
  async healthz(): Promise<ResponseObject> {
    return this.healthCheckObject;
  }
}
