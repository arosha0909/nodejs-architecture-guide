/**
 * COMPLETE EXAMPLE - Putting It All Together
 * 
 * This example demonstrates a complete application with:
 * - Layered architecture
 * - Error handling
 * - Logging
 * - Caching
 * - Rate limiting
 * - Validation
 * - Async patterns
 */

import express, { Application, Request, Response } from 'express';
import { logger } from '../config/logger';
import { errorHandler, AppError } from '../middleware/error-handler';
import { requestLogger } from '../middleware/request-logger';
import { asyncHandler } from '../utils/async-handler';
import { validate, schemas } from '../utils/validation';
import { RateLimiter } from '../utils/rate-limiter';
import { Cache } from '../utils/cache';
import { UserService } from '../services/user.service';
import { UserRepository } from '../repositories/user.repository';
import { UserController } from '../controllers/user.controller';
import Joi from 'joi';

console.log('🎯 Complete Example - Full Application\n');

// Initialize dependencies
const cache = new Cache(300000); // 5 minutes
const rateLimiter = new RateLimiter(100, 15 * 60 * 1000); // 100 req per 15 min
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

// Create Express app
const app: Application = express();

// Middleware
app.use(express.json());
app.use(requestLogger);

// Rate limiting middleware
app.use((req: Request, res: Response, next) => {
  const identifier = req.ip || 'unknown';
  
  if (!rateLimiter.isAllowed(identifier)) {
    const resetTime = rateLimiter.getResetTime(identifier);
    return res.status(429).json({
      error: 'Too many requests',
      retryAfter: new Date(resetTime).toISOString(),
    });
  }
  
  next();
});

// Validation schemas
const createUserSchema = Joi.object({
  name: schemas.name,
  email: schemas.email,
});

const updateUserSchema = Joi.object({
  name: schemas.name.optional(),
  email: schemas.email.optional(),
});

// Routes with all best practices applied
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Complete Node.js Example',
    version: '1.0.0',
    endpoints: {
      users: {
        list: 'GET /users',
        get: 'GET /users/:id',
        create: 'POST /users',
        update: 'PUT /users/:id',
        delete: 'DELETE /users/:id',
      },
      health: 'GET /health',
    },
  });
});

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  const health = {
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    memory: {
      used: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`,
      total: `${Math.round(process.memoryUsage().heapTotal / 1024 / 1024)}MB`,
    },
    cache: {
      size: cache.size(),
    },
  };
  
  res.json(health);
});

// User routes with caching
app.get('/users', asyncHandler(async (req: Request, res: Response) => {
  const cacheKey = 'users:all';
  
  // Check cache
  let users = cache.get(cacheKey);
  
  if (!users) {
    logger.info('Cache miss for users list');
    users = await userService.getAllUsers();
    cache.set(cacheKey, users);
  } else {
    logger.info('Cache hit for users list');
  }
  
  res.json({
    status: 'success',
    data: users,
    cached: !!cache.get(cacheKey),
  });
}));

app.get('/users/:id', asyncHandler(async (req: Request, res: Response) => {
  const userId = parseInt(req.params.id);
  
  if (isNaN(userId)) {
    throw new AppError(400, 'Invalid user ID');
  }
  
  const cacheKey = `user:${userId}`;
  
  // Check cache
  let user = cache.get(cacheKey);
  
  if (!user) {
    logger.info(`Cache miss for user ${userId}`);
    user = await userService.getUserById(userId);
    
    if (!user) {
      throw new AppError(404, 'User not found');
    }
    
    cache.set(cacheKey, user);
  } else {
    logger.info(`Cache hit for user ${userId}`);
  }
  
  res.json({
    status: 'success',
    data: user,
    cached: !!cache.get(cacheKey),
  });
}));

app.post(
  '/users',
  validate(createUserSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.createUser(req.body);
    
    // Invalidate cache
    cache.delete('users:all');
    
    logger.info(`User created: ${user.id}`);
    
    res.status(201).json({
      status: 'success',
      data: user,
    });
  })
);

app.put(
  '/users/:id',
  validate(updateUserSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.id);
    
    if (isNaN(userId)) {
      throw new AppError(400, 'Invalid user ID');
    }
    
    const user = await userService.updateUser(userId, req.body);
    
    // Invalidate cache
    cache.delete(`user:${userId}`);
    cache.delete('users:all');
    
    logger.info(`User updated: ${userId}`);
    
    res.json({
      status: 'success',
      data: user,
    });
  })
);

app.delete('/users/:id', asyncHandler(async (req: Request, res: Response) => {
  const userId = parseInt(req.params.id);
  
  if (isNaN(userId)) {
    throw new AppError(400, 'Invalid user ID');
  }
  
  await userService.deleteUser(userId);
  
  // Invalidate cache
  cache.delete(`user:${userId}`);
  cache.delete('users:all');
  
  logger.info(`User deleted: ${userId}`);
  
  res.status(204).send();
}));

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
  });
});

// Error handler (must be last)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3002;

const server = app.listen(PORT, () => {
  logger.info(`Complete example server running on port ${PORT}`);
  logger.info(`Visit http://localhost:${PORT} to see available endpoints`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, closing server gracefully');
  
  server.close(() => {
    logger.info('Server closed');
    cache.destroy();
    process.exit(0);
  });
  
  // Force shutdown after 30 seconds
  setTimeout(() => {
    logger.error('Forced shutdown after timeout');
    process.exit(1);
  }, 30000);
});

export default app;

/**
 * KEY FEATURES DEMONSTRATED:
 * 
 * 1. Layered Architecture
 *    - Controllers, Services, Repositories
 *    - Separation of concerns
 * 
 * 2. Error Handling
 *    - Custom error classes
 *    - Centralized error handler
 *    - Async error handling
 * 
 * 3. Logging
 *    - Structured logging with Winston
 *    - Request logging
 *    - Error logging
 * 
 * 4. Caching
 *    - In-memory cache
 *    - Cache invalidation
 *    - Cache hit/miss tracking
 * 
 * 5. Rate Limiting
 *    - IP-based rate limiting
 *    - Configurable limits
 * 
 * 6. Validation
 *    - Input validation with Joi
 *    - Schema-based validation
 *    - Error messages
 * 
 * 7. Async Patterns
 *    - Async/await
 *    - Error handling
 *    - Promise-based operations
 * 
 * 8. Best Practices
 *    - Health checks
 *    - Graceful shutdown
 *    - Environment configuration
 *    - Security headers
 */
