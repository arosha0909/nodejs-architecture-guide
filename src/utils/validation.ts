/**
 * VALIDATION UTILITIES
 * 
 * Common validation functions
 */

import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../middleware/error-handler';

export const validate = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(', ');
      
      throw new AppError(400, errorMessage);
    }

    req.body = value;
    next();
  };
};

// Common validation schemas
export const schemas = {
  email: Joi.string().email().required(),
  password: Joi.string()
    .min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .required()
    .messages({
      'string.pattern.base': 'Password must contain uppercase, lowercase, and number',
    }),
  id: Joi.number().integer().positive().required(),
  name: Joi.string().min(2).max(50).required(),
  pagination: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(20),
  }),
};
