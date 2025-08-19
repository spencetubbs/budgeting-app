// const PinoLevelToSeverityLookup = {
//   trace: 'DEBUG',
//   debug: 'DEBUG',
//   info: 'INFO',
//   warn: 'WARNING',
//   error: 'ERR',
//   fatal: 'CRIT',
// };

const PinoRedactValues = [
  'req.headers.Authorization',
  'req.headers.authorization',
  'err.config.headers.Authorization',
  'err.config.headers.authorization',
  'Authorization',
  'authorization',
  'Password',
  'password',
  // Use this syntax for headers with dashes in them.
  '["x-admin-key"]',
];

export const getPinoConfig = () => {
  return {
    pinoHttp: {
      // customProps: (req) => {
      //   return (req).user
      //     ? {
      //         context: 'HTTP',
      //         userId: (req).user.userId
      //       }
      //     : {
      //         context: 'HTTP',
      //       };
      // },
      level: process.env.LOG_LEVL ?? 'info',
      // customLogLevel: (req, res, err) => {
      //   if (res.statusCode >= 500 ?? err) {
      //     return 'error';
      //   }
      //   if (res.statusCode >= 400) {
      //     return 'warn';
      //   }

      //   return 'info';
      // },
      // formatters: {
      //   level: (label) => {
      //     return {
      //       severity:
      //         PinoLevelToSeverityLookup[label] ??
      //         PinoLevelToSeverityLookup['info'],
      //       level: label.toUpperCase(),
      //     };
      //   },
      // },
      transport:
        process.env.APP_ENVIRONMENT === 'local'
          ? {
              target: 'pino-pretty'
            }
          : undefined,
      redact:
        process.env.APP_ENVIRONMENT !== 'local' ? PinoRedactValues : undefined
    }
  }
}
