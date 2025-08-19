import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { createLogger } from './logging';
import { LoggerErrorInterceptor } from 'nestjs-pino';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: await createLogger(),
  });

  app.enableCors();
  // app.disable('x-powered-by');
  app.useGlobalInterceptors(new LoggerErrorInterceptor());
  app.enableShutdownHooks();

  const config = new DocumentBuilder()
    .setTitle('API Template')
    .setVersion(process.env.APP_VERSION_NUMBER ?? '0.0.0')
    .addBearerAuth()
    .addTag('Health')
    .addTag('Category')
    .addTag('Transaction')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
