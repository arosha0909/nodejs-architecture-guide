# Node.js Best Practices Guide

## Code Organization

### 1. Layered Architecture

```
src/
├── controllers/    # HTTP request handlers
├── services/       # Business logic
├── repositories/   # Data access
├── models/         # Data structures
├── middleware/     # Express middleware
├── utils/          # Helper functions
└── config/         # Configuration
```

**Benefits:**
- Separation of concerns
- Easier testing
- Better maintainability
- Clear dependencies

---

## Error Handling

### 1. Use Custom Error Classes

```typescript
class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
  }
}
```

### 2. Centralized Error Handler

```typescript
app.use((err, req, res, next) => {
  logger.error(err);
  res.status(err.statusCode || 500).json({
    status: 'error',
    message: err.message
  });
});
```

### 3. Handle Unhandled Rejections

```typescript
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection:', reason);
  process.exit(1);
});

process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});
```

---

## Async Patterns

### 1. Prefer Async/Await

```typescript
// ✅ Good
async function getUser(id: number) {
  try {
    const user = await userRepository.findById(id);
    return user;
  } catch (error) {
    throw new AppError(500, 'Failed to fetch user');
  }
}

// ❌ Bad
function getUser(id: number) {
  return userRepository.findById(id)
    .then(user => user)
    .catch(error => {
      throw new AppError(500, 'Failed to fetch user');
    });
}
```

### 2. Parallel Execution

```typescript
// ✅ Good - Parallel
const [users, posts, comments] = await Promise.all([
  fetchUsers(),
  fetchPosts(),
  fetchComments()
]);

// ❌ Bad - Sequential
const users = await fetchUsers();
const posts = await fetchPosts();
const comments = await fetchComments();
```

---

## Security

### 1. Environment Variables

```typescript
// ✅ Good
import dotenv from 'dotenv';
dotenv.config();

const config = {
  port: process.env.PORT || 3000,
  dbUrl: process.env.DATABASE_URL,
  apiKey: process.env.API_KEY
};
```

### 2. Input Validation

```typescript
import Joi from 'joi';

const userSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  name: Joi.string().min(2).max(50).required()
});

const { error, value } = userSchema.validate(req.body);
```

### 3. Rate Limiting

```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### 4. Security Headers

```typescript
import helmet from 'helmet';
app.use(helmet());
```

---

## Performance

### 1. Use Caching

```typescript
import NodeCache from 'node-cache';
const cache = new NodeCache({ stdTTL: 600 });

async function getData(key: string) {
  const cached = cache.get(key);
  if (cached) return cached;
  
  const data = await fetchFromDB(key);
  cache.set(key, data);
  return data;
}
```

### 2. Connection Pooling

```typescript
const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});
```

### 3. Use Compression

```typescript
import compression from 'compression';
app.use(compression());
```

### 4. Implement Clustering

```typescript
import cluster from 'cluster';
import os from 'os';

if (cluster.isPrimary) {
  const numCPUs = os.cpus().length;
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
} else {
  startServer();
}
```

---

## Logging

### 1. Structured Logging

```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// ✅ Good
logger.info('User logged in', { userId: 123, ip: req.ip });

// ❌ Bad
console.log('User logged in');
```

---

## Testing

### 1. Unit Tests

```typescript
describe('UserService', () => {
  it('should create a user', async () => {
    const userData = { name: 'John', email: 'john@example.com' };
    const user = await userService.createUser(userData);
    
    expect(user).toBeDefined();
    expect(user.email).toBe(userData.email);
  });
});
```

### 2. Integration Tests

```typescript
describe('User API', () => {
  it('POST /users should create a user', async () => {
    const response = await request(app)
      .post('/users')
      .send({ name: 'John', email: 'john@example.com' })
      .expect(201);
    
    expect(response.body.data.email).toBe('john@example.com');
  });
});
```

---

## Dependency Management

### 1. Keep Dependencies Updated

```bash
npm outdated
npm update
```

### 2. Use Exact Versions in Production

```json
{
  "dependencies": {
    "express": "4.18.2"  // Not "^4.18.2"
  }
}
```

### 3. Audit Security

```bash
npm audit
npm audit fix
```

---

## Monitoring

### 1. Health Checks

```typescript
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    timestamp: new Date().toISOString()
  });
});
```

### 2. Performance Monitoring

```typescript
const start = Date.now();
// ... operation
const duration = Date.now() - start;
logger.info('Operation completed', { duration });
```

---

## Documentation

### 1. Code Comments

```typescript
/**
 * Creates a new user in the system
 * @param userData - User data to create
 * @returns Created user object
 * @throws {AppError} If email already exists
 */
async function createUser(userData: CreateUserDTO): Promise<User> {
  // Implementation
}
```

### 2. API Documentation

Use tools like:
- Swagger/OpenAPI
- Postman Collections
- README with examples

---

## Deployment

### 1. Use Process Managers

```bash
# PM2
pm2 start app.js -i max

# Docker
docker-compose up -d
```

### 2. Environment-Specific Configs

```typescript
const config = {
  development: {
    port: 3000,
    logLevel: 'debug'
  },
  production: {
    port: 80,
    logLevel: 'error'
  }
};

export default config[process.env.NODE_ENV || 'development'];
```

### 3. Graceful Shutdown

```typescript
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, closing server...');
  server.close(() => {
    logger.info('Server closed');
    process.exit(0);
  });
});
```
