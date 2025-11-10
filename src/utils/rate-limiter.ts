/**
 * RATE LIMITER UTILITY
 * 
 * Simple in-memory rate limiter
 */

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

export class RateLimiter {
  private requests = new Map<string, RateLimitEntry>();

  constructor(
    private maxRequests: number,
    private windowMs: number
  ) {
    // Clean up old entries every minute
    setInterval(() => this.cleanup(), 60000);
  }

  isAllowed(identifier: string): boolean {
    const now = Date.now();
    const entry = this.requests.get(identifier);

    if (!entry || now > entry.resetAt) {
      // First request or window expired
      this.requests.set(identifier, {
        count: 1,
        resetAt: now + this.windowMs,
      });
      return true;
    }

    if (entry.count >= this.maxRequests) {
      return false;
    }

    entry.count++;
    return true;
  }

  getRemainingRequests(identifier: string): number {
    const entry = this.requests.get(identifier);
    
    if (!entry || Date.now() > entry.resetAt) {
      return this.maxRequests;
    }

    return Math.max(0, this.maxRequests - entry.count);
  }

  getResetTime(identifier: string): number {
    const entry = this.requests.get(identifier);
    
    if (!entry) {
      return Date.now() + this.windowMs;
    }

    return entry.resetAt;
  }

  reset(identifier: string): void {
    this.requests.delete(identifier);
  }

  private cleanup(): void {
    const now = Date.now();
    
    for (const [key, entry] of this.requests.entries()) {
      if (now > entry.resetAt) {
        this.requests.delete(key);
      }
    }
  }
}

/**
 * USAGE:
 * 
 * const limiter = new RateLimiter(100, 15 * 60 * 1000); // 100 requests per 15 minutes
 * 
 * app.use((req, res, next) => {
 *   const identifier = req.ip;
 *   
 *   if (!limiter.isAllowed(identifier)) {
 *     return res.status(429).json({
 *       error: 'Too many requests',
 *       retryAfter: limiter.getResetTime(identifier)
 *     });
 *   }
 *   
 *   next();
 * });
 */
