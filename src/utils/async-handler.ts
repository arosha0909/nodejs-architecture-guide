/**
 * ASYNC HANDLER UTILITY
 * 
 * Wraps async route handlers to catch errors automatically
 */

import { Request, Response, NextFunction } from 'express';

type AsyncFunction = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<any>;

export const asyncHandler = (fn: AsyncFunction) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * USAGE:
 * 
 * app.get('/users/:id', asyncHandler(async (req, res) => {
 *   const user = await userService.getUser(req.params.id);
 *   res.json(user);
 * }));
 */
