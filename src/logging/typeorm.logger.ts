import { Logger } from '@nestjs/common';
import { AbstractLogger, LogLevel, LogMessage, LoggerOptions } from 'typeorm';

export class TypeOrmLogger extends AbstractLogger {
  private readonly logger = new Logger(TypeOrmLogger.name);

  constructor(options?: LoggerOptions) {
    super(options);
  }

  protected writeLog(level: LogLevel, logMessage: LogMessage | LogMessage[]) {
    const messages = this.prepareLogMessages(logMessage, {
      highlightSql: false,
    });

    for (const message of messages) {
      switch (message.type ?? level) {
        case 'log':
        case 'schema-build':
        case 'migration':
          this.logger.log(message.message);
          break;

        case 'info':
        case 'query':
          if (message.prefix) {
            this.logger.log({
              prefix: message.prefix,
              message: message.message,
            });
          } else {
            this.logger.log(message.message);
          }
          break;

        case 'warn':
        case 'query-slow':
          if (message.prefix) {
            this.logger.warn({
              prefix: message.prefix,
              message: message.message,
            });
          } else {
            this.logger.warn(message.message);
          }
          break;

        case 'error':
        case 'query-error':
          if (message.prefix) {
            this.logger.error({
              prefix: message.prefix,
              message: message.message,
            });
          } else {
            this.logger.error(message.message);
          }
          break;
      }
    }
  }
}
