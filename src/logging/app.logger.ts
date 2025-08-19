import { Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { Logger, LoggerModule } from "nestjs-pino";
import { getPinoConfig } from ".";

export async function createLogger(): Promise<Logger> {
  @Module({
    imports: [LoggerModule.forRoot(getPinoConfig())],
  })
  class LoggerExtensionModule {}

  const app = await NestFactory.createApplicationContext(
    LoggerExtensionModule,
    {
      // Disable the native logger entirely
      logger: false,
      // Set abortOnError so it doesn't crash the app on LoggerExtensionModule initialization, otherwise we won't see any error messages
      abortOnError: false,
    },
  );
  await app.close();
  return app.get(Logger); // retrieve the created logger instance
}
