/**
 * LAYERED ARCHITECTURE EXAMPLE - CONTROLLER LAYER
 * 
 * Controllers handle HTTP requests and responses
 * They should be thin and delegate business logic to services
 */

import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';
import { AppError } from '../middleware/error-handler';
import { logger } from '../config/logger';

export class UserController {
  constructor(private userService: UserService) {}

  async getUser(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = parseInt(req.params.id);
      
      if (isNaN(userId)) {
        throw new AppError(400, 'Invalid user ID');
      }

      const user = await this.userService.getUserById(userId);
      
      if (!user) {
        throw new AppError(404, 'User not found');
      }

      logger.info(`User retrieved: ${userId}`);
      
      res.json({
        status: 'success',
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  async createUser(req: Request, res: Response, next: NextFunction) {
    try {
      const userData = req.body;
      
      const user = await this.userService.createUser(userData);
      
      logger.info(`User created: ${user.id}`);
      
      res.status(201).json({
        status: 'success',
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateUser(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = parseInt(req.params.id);
      const userData = req.body;
      
      const user = await this.userService.updateUser(userId, userData);
      
      logger.info(`User updated: ${userId}`);
      
      res.json({
        status: 'success',
        data: user,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteUser(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = parseInt(req.params.id);
      
      await this.userService.deleteUser(userId);
      
      logger.info(`User deleted: ${userId}`);
      
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
