import { Logger, Module, OnModuleInit } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
import { getPinoConfig } from './logging';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmLogger } from './logging/typeorm.logger';
import { join } from 'path';
import { HealthzModule } from './healthz/healthz.module';
import { TestModule } from './test/test.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    LoggerModule.forRoot(getPinoConfig()),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      poolSize: Number(process.env.DB_POOL_SIZE) || 100,
      entities: [join(__dirname, '**', './data/entities/*.entity.{ts,js}')],
      logger:
        process.env.APP_ENVIRONMENT === 'local'
          ? 'advanced-console'
          : new TypeOrmLogger(true),
      ssl:
        process.env.APP_ENVIRONMENT === 'local' ||
        process.env.APP_ENVIRONMENT === 'localhost'
          ? true
          : undefined,
      extra:
        process.env.APP_ENVIRONMENT === 'local' ||
        process.env.APP_ENVIRONMENT === 'localhost'
          ? {
              ssl: {
                rejectUnauthorized: false,
              }
            }
          : undefined,
    }),
    HealthzModule,
    TestModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule implements OnModuleInit {
  private readonly logger = new Logger(AppModule.name);

  onModuleInit() {
    if (!process.env.DB_HOST) {
      this.logger.error('DB_HOST not set');
    }
    if (!process.env.DB_PORT) {
      this.logger.error('DB_HOST not set');
    }
    if (!process.env.DB_USER) {
      this.logger.error('DB_HOST not set');
    }
    if (!process.env.DB_PASSWORD) {
      this.logger.error('DB_HOST not set');
    }
    if (!process.env.DB_NAME) {
      this.logger.error('DB_HOST not set');
    }
  }
}
