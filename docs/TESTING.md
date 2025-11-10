# Testing Guide

## Table of Contents
1. [Testing Strategy](#testing-strategy)
2. [Unit Tests](#unit-tests)
3. [Integration Tests](#integration-tests)
4. [E2E Tests](#e2e-tests)
5. [Best Practices](#best-practices)

---

## Testing Strategy

### Testing Pyramid

```
        /\
       /  \
      / E2E \
     /--------\
    /          \
   / Integration \
  /--------------\
 /                \
/   Unit Tests     \
--------------------
```

- **Unit Tests**: 70% - Test individual functions/classes
- **Integration Tests**: 20% - Test component interactions
- **E2E Tests**: 10% - Test complete user flows

---

## Unit Tests

### Setup

```bash
npm install --save-dev jest @types/jest ts-jest
```

**jest.config.js:**
```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.ts', '**/?(*.)+(spec|test).ts'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/**/*.test.ts'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
};
```

### Example: Testing Services

```typescript
// user.service.test.ts
import { UserService } from '../services/user.service';
import { UserRepository } from '../repositories/user.repository';
import { AppError } from '../middleware/error-handler';

describe('UserService', () => {
  let userService: UserService;
  let userRepository: UserRepository;

  beforeEach(() => {
    userRepository = new UserRepository();
    userService = new UserService(userRepository);
  });

  describe('createUser', () => {
    it('should create a user successfully', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com'
      };

      const user = await userService.createUser(userData);

      expect(user).toBeDefined();
      expect(user.email).toBe(userData.email);
      expect(user.name).toBe(userData.name);
      expect(user.id).toBeDefined();
    });

    it('should throw error if email already exists', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com'
      };

      await userService.createUser(userData);

      await expect(
        userService.createUser(userData)
      ).rejects.toThrow(AppError);
    });

    it('should throw error if email is missing', async () => {
      const userData = {
        name: 'John Doe',
        email: ''
      };

      await expect(
        userService.createUser(userData)
      ).rejects.toThrow('Email and name are required');
    });
  });

  describe('getUserById', () => {
    it('should return user if exists', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com'
      };

      const createdUser = await userService.createUser(userData);
      const foundUser = await userService.getUserById(createdUser.id);

      expect(foundUser).toEqual(createdUser);
    });

    it('should return null if user does not exist', async () => {
      const user = await userService.getUserById(999);
      expect(user).toBeNull();
    });
  });
});
```

### Example: Testing Utilities

```typescript
// cache.test.ts
import { Cache } from '../utils/cache';

describe('Cache', () => {
  let cache: Cache;

  beforeEach(() => {
    cache = new Cache(1000); // 1 second TTL
  });

  afterEach(() => {
    cache.destroy();
  });

  it('should store and retrieve values', () => {
    cache.set('key1', 'value1');
    expect(cache.get('key1')).toBe('value1');
  });

  it('should return null for non-existent keys', () => {
    expect(cache.get('nonexistent')).toBeNull();
  });

  it('should expire values after TTL', async () => {
    cache.set('key1', 'value1', 100); // 100ms TTL
    
    expect(cache.get('key1')).toBe('value1');
    
    await new Promise(resolve => setTimeout(resolve, 150));
    
    expect(cache.get('key1')).toBeNull();
  });

  it('should delete values', () => {
    cache.set('key1', 'value1');
    expect(cache.has('key1')).toBe(true);
    
    cache.delete('key1');
    expect(cache.has('key1')).toBe(false);
  });

  it('should clear all values', () => {
    cache.set('key1', 'value1');
    cache.set('key2', 'value2');
    
    expect(cache.size()).toBe(2);
    
    cache.clear();
    expect(cache.size()).toBe(0);
  });
});
```

---

## Integration Tests

### Setup

```bash
npm install --save-dev supertest @types/supertest
```

### Example: Testing API Endpoints

```typescript
// user.controller.test.ts
import request from 'supertest';
import app from '../index';

describe('User API', () => {
  describe('POST /users', () => {
    it('should create a new user', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com'
      };

      const response = await request(app)
        .post('/users')
        .send(userData)
        .expect(201);

      expect(response.body.status).toBe('success');
      expect(response.body.data.email).toBe(userData.email);
    });

    it('should return 400 for invalid data', async () => {
      const response = await request(app)
        .post('/users')
        .send({ name: 'John' }) // Missing email
        .expect(400);

      expect(response.body.status).toBe('error');
    });

    it('should return 409 for duplicate email', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com'
      };

      await request(app).post('/users').send(userData);
      
      const response = await request(app)
        .post('/users')
        .send(userData)
        .expect(409);

      expect(response.body.message).toContain('already exists');
    });
  });

  describe('GET /users/:id', () => {
    it('should return user by id', async () => {
      const createResponse = await request(app)
        .post('/users')
        .send({ name: 'John', email: 'john@example.com' });

      const userId = createResponse.body.data.id;

      const response = await request(app)
        .get(`/users/${userId}`)
        .expect(200);

      expect(response.body.data.id).toBe(userId);
    });

    it('should return 404 for non-existent user', async () => {
      await request(app)
        .get('/users/999')
        .expect(404);
    });
  });
});
```

---

## Mocking

### Mocking Dependencies

```typescript
// user.service.test.ts with mocks
import { UserService } from '../services/user.service';
import { UserRepository } from '../repositories/user.repository';

jest.mock('../repositories/user.repository');

describe('UserService with Mocks', () => {
  let userService: UserService;
  let mockUserRepository: jest.Mocked<UserRepository>;

  beforeEach(() => {
    mockUserRepository = new UserRepository() as jest.Mocked<UserRepository>;
    userService = new UserService(mockUserRepository);
  });

  it('should call repository.create', async () => {
    const userData = { name: 'John', email: 'john@example.com' };
    const mockUser = { id: 1, ...userData, createdAt: new Date(), updatedAt: new Date() };

    mockUserRepository.create.mockResolvedValue(mockUser);
    mockUserRepository.findByEmail.mockResolvedValue(null);

    const result = await userService.createUser(userData);

    expect(mockUserRepository.create).toHaveBeenCalledWith(userData);
    expect(result).toEqual(mockUser);
  });
});
```

### Mocking External APIs

```typescript
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('External API', () => {
  it('should fetch data from API', async () => {
    const mockData = { id: 1, name: 'Test' };
    mockedAxios.get.mockResolvedValue({ data: mockData });

    const result = await fetchFromAPI();

    expect(result).toEqual(mockData);
    expect(mockedAxios.get).toHaveBeenCalledWith('https://api.example.com/data');
  });
});
```

---

## Test Coverage

```bash
# Run tests with coverage
npm test -- --coverage

# Generate HTML coverage report
npm test -- --coverage --coverageReporters=html

# View coverage report
open coverage/index.html
```

---

## Best Practices

### 1. Test Structure (AAA Pattern)

```typescript
it('should do something', () => {
  // Arrange
  const input = 'test';
  const expected = 'TEST';

  // Act
  const result = toUpperCase(input);

  // Assert
  expect(result).toBe(expected);
});
```

### 2. Descriptive Test Names

```typescript
// ✅ Good
it('should return 404 when user does not exist', () => {});

// ❌ Bad
it('test user', () => {});
```

### 3. One Assertion Per Test

```typescript
// ✅ Good
it('should have correct email', () => {
  expect(user.email).toBe('john@example.com');
});

it('should have correct name', () => {
  expect(user.name).toBe('John');
});

// ❌ Bad
it('should have correct properties', () => {
  expect(user.email).toBe('john@example.com');
  expect(user.name).toBe('John');
  expect(user.age).toBe(30);
});
```

### 4. Use beforeEach/afterEach

```typescript
describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    service = new UserService();
  });

  afterEach(() => {
    // Cleanup
  });

  it('test 1', () => {});
  it('test 2', () => {});
});
```

### 5. Test Edge Cases

```typescript
describe('divide', () => {
  it('should divide positive numbers', () => {
    expect(divide(10, 2)).toBe(5);
  });

  it('should divide negative numbers', () => {
    expect(divide(-10, 2)).toBe(-5);
  });

  it('should throw error when dividing by zero', () => {
    expect(() => divide(10, 0)).toThrow('Division by zero');
  });

  it('should handle decimal results', () => {
    expect(divide(10, 3)).toBeCloseTo(3.33, 2);
  });
});
```

---

## Continuous Integration

### GitHub Actions Example

```yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test -- --coverage
      
      - name: Upload coverage
        uses: codecov/codecov-action@v2
```

---

## Performance Testing

```typescript
describe('Performance', () => {
  it('should complete within time limit', async () => {
    const start = Date.now();
    
    await performOperation();
    
    const duration = Date.now() - start;
    expect(duration).toBeLessThan(1000); // 1 second
  });
});
```
