/**
 * LOGGER FACTORY
 * 
 * Create loggers for different modules
 */

import winston from 'winston';

export class LoggerFactory {
  private static loggers = new Map<string, winston.Logger>();

  static getLogger(module: string): winston.Logger {
    if (!this.loggers.has(module)) {
      const logger = winston.createLogger({
        level: process.env.LOG_LEVEL || 'info',
        format: winston.format.combine(
          winston.format.timestamp(),
          winston.format.label({ label: module }),
          winston.format.printf(
            ({ timestamp, label, level, message }) =>
              `${timestamp} [${label}] ${level}: ${message}`
          )
        ),
        transports: [
          new winston.transports.Console(),
          new winston.transports.File({ filename: `logs/${module}.log` }),
        ],
      });

      this.loggers.set(module, logger);
    }

    return this.loggers.get(module)!;
  }
}

/**
 * USAGE:
 * 
 * const logger = LoggerFactory.getLogger('UserService');
 * logger.info('User created');
 * logger.error('Failed to create user');
 */
