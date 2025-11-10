<div align="center">

# 🚀 Node.js Complete Architecture Guide

### *A Comprehensive Developer's Guide to Node.js Best Practices*

**Author:** Arosha RJ

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

</div>

---

## 📚 Table of Contents

- [Overview](#-overview)
- [Architecture](#-nodejs-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Core Concepts](#-core-concepts)
- [Best Practices](#-best-practices)
- [Examples](#-practical-examples)
- [Performance](#-performance-optimization)
- [Security](#-security)
- [Resources](#-additional-resources)

---

## 🎯 Overview

This project demonstrates **production-ready Node.js architecture** with TypeScript, covering:


✅ **Event Loop & Non-Blocking I/O**  
✅ **Worker Threads & Clustering**  
✅ **Streams & Buffers**  
✅ **Error Handling Patterns**  
✅ **Layered Architecture (MVC)**  
✅ **Dependency Injection**  
✅ **Logging & Monitoring**  
✅ **Security Best Practices**  
✅ **Performance Optimization**

---

## 🏗️ Node.js Architecture

### The Event Loop

```
   ┌───────────────────────────┐
┌─>│           timers          │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     pending callbacks     │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │       idle, prepare       │
│  └─────────────┬─────────────┘      ┌───────────────┐
│  ┌─────────────┴─────────────┐      │   incoming:   │
│  │           poll            │<─────┤  connections, │
│  └─────────────┬─────────────┘      │   data, etc.  │
│  ┌─────────────┴─────────────┐      └───────────────┘
│  │           check           │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
└──┤      close callbacks      │
   └───────────────────────────┘
```

### Node.js Internal Architecture

```
┌─────────────────────────────────────────┐
│        JavaScript Application           │
├─────────────────────────────────────────┤
│            Node.js Bindings             │
├─────────────────────────────────────────┤
│     V8 Engine    │    libuv (C++)       │
│   (JavaScript)   │  (Event Loop, I/O)   │
└─────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
nodejs-complete-guide/
├── src/
│   ├── config/              # Configuration files
│   ├── controllers/         # Route controllers
│   ├── services/            # Business logic
│   ├── repositories/        # Data access layer
│   ├── models/              # Data models
│   ├── middleware/          # Express middleware
│   ├── utils/               # Utility functions
│   ├── workers/             # Worker threads
│   ├── streams/             # Stream examples
│   └── index.ts             # Application entry point
├── docs/                    # Additional documentation
├── tests/                   # Test files
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.x
- npm or yarn
- TypeScript knowledge

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Build the project
npm run build

# Run in development mode
npm run dev

# Run in production mode
npm start
```

---

## 💡 Core Concepts

### 1️⃣ Event Loop & Timers
- Event loop phases and execution order
- setTimeout, setInterval, setImmediate
- process.nextTick and microtasks
- 📂 Examples: `01-event-loop.ts`, `02-event-loop-phases.ts`, `10-timers.ts`

### 2️⃣ Buffers & Binary Data
- Creating and manipulating buffers
- Encoding/decoding (UTF-8, Base64, Hex)
- Binary data operations
- 📂 Example: `11-buffers.ts`

### 3️⃣ Streams
- Readable, Writable, Duplex, Transform
- Backpressure handling
- Efficient file processing
- 📂 Example: `stream-examples.ts`

### 4️⃣ File System
- Sync vs Async operations
- Promises API
- File and directory operations
- 📂 Example: `13-file-system.ts`

### 5️⃣ Child Processes
- spawn, exec, execFile, fork
- Process communication
- Error handling
- 📂 Example: `08-child-processes.ts`

### 6️⃣ Event Emitters
- Event-driven architecture
- Custom events
- Multiple listeners
- 📂 Example: `09-event-emitters.ts`

### 7️⃣ Worker Threads
- CPU-intensive tasks
- Parallel execution
- Thread communication
- 📂 Example: `cpu-intensive-worker.ts`

### 8️⃣ Clustering
- Multi-core utilization
- Load balancing
- Process management
- 📂 Example: `03-clustering.ts`

### 9️⃣ Modules
- CommonJS vs ES Modules
- Module caching
- Import/Export patterns
- 📂 Example: `12-modules.ts`

---

## ✨ Best Practices

### 🎯 Architecture Patterns

#### Layered Architecture (Recommended)

```
┌──────────────────────────────┐
│      Controllers Layer       │  ← HTTP Request Handling
├──────────────────────────────┤
│       Services Layer         │  ← Business Logic
├──────────────────────────────┤
│     Repository Layer         │  ← Data Access
├──────────────────────────────┤
│        Models Layer          │  ← Data Models
└──────────────────────────────┘
```

### 🔒 Error Handling

```typescript
// ✅ Good: Centralized error handling
class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
  }
}

// ❌ Bad: Swallowing errors
try {
  await riskyOperation();
} catch (err) {
  console.log('Error occurred'); // Don't do this!
}
```

### 📝 Logging

```typescript
// ✅ Good: Structured logging with Winston
logger.info('User logged in', { userId: 123, ip: '192.168.1.1' });

// ❌ Bad: Console.log in production
console.log('User logged in');
```

### 🔐 Environment Variables

```typescript
// ✅ Good: Validate environment variables
import Joi from 'joi';

const envSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production').required(),
  PORT: Joi.number().default(3000),
}).unknown();

const { error, value: env } = envSchema.validate(process.env);
```

### ⚡ Async/Await Best Practices

```typescript
// ✅ Good: Parallel execution
const [users, posts] = await Promise.all([
  fetchUsers(),
  fetchPosts()
]);

// ❌ Bad: Sequential execution
const users = await fetchUsers();
const posts = await fetchPosts();
```

---

## 🎓 Practical Examples (13 Complete Examples)

| # | Topic | File | Difficulty |
|---|-------|------|------------|
| 1 | Event Loop Basics | `01-event-loop.ts` | ⭐ Beginner |
| 2 | Event Loop Phases | `02-event-loop-phases.ts` | ⭐⭐ Intermediate |
| 3 | Clustering | `03-clustering.ts` | ⭐⭐ Intermediate |
| 4 | Async Patterns | `04-async-patterns.ts` | ⭐⭐ Intermediate |
| 5 | Memory Management | `05-memory-management.ts` | ⭐⭐⭐ Advanced |
| 6 | Design Patterns | `06-design-patterns.ts` | ⭐⭐ Intermediate |
| 7 | Complete App | `07-complete-example.ts` | ⭐⭐⭐ Advanced |
| 8 | Child Processes | `08-child-processes.ts` | ⭐⭐ Intermediate |
| 9 | Event Emitters | `09-event-emitters.ts` | ⭐⭐ Intermediate |
| 10 | Timers | `10-timers.ts` | ⭐ Beginner |
| 11 | Buffers | `11-buffers.ts` | ⭐⭐ Intermediate |
| 12 | Modules | `12-modules.ts` | ⭐ Beginner |
| 13 | File System | `13-file-system.ts` | ⭐⭐ Intermediate |

### Quick Run Commands
```bash
npm run example:event-loop
npm run example:timers
npm run example:buffers
npm run example:child-process
npm run example:events
# ... and more!
```

---

## ⚡ Performance Optimization

### 1. Use Clustering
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

### 2. Implement Caching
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

### 3. Use Compression
```typescript
import compression from 'compression';
app.use(compression());
```

### 4. Connection Pooling
```typescript
// Database connection pooling
const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});
```

---

## 🔐 Security

### Essential Security Practices

```typescript
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

// 1. Use Helmet for security headers
app.use(helmet());

// 2. Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

// 3. Input validation
import Joi from 'joi';

const schema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required()
});

// 4. Sanitize user input
import mongoSanitize from 'express-mongo-sanitize';
app.use(mongoSanitize());

// 5. Use HTTPS in production
// 6. Keep dependencies updated
// 7. Use environment variables for secrets
```

---

## 📊 Monitoring & Debugging

### Memory Usage
```typescript
console.log(process.memoryUsage());
// {
//   rss: 4935680,
//   heapTotal: 1826816,
//   heapUsed: 650472,
//   external: 49879
// }
```

### CPU Profiling
```bash
node --prof app.js
node --prof-process isolate-0xnnnnnnnnnnnn-v8.log > processed.txt
```

---

## 📖 Complete Documentation (15+ Guides)

### Core Topics
- [Architecture Deep Dive](docs/ARCHITECTURE.md)
- [Best Practices](docs/BEST-PRACTICES.md)
- [Performance Optimization](docs/PERFORMANCE.md)
- [Security Guidelines](docs/SECURITY.md)
- [Testing Strategies](docs/TESTING.md)

### Advanced Topics
- [Worker Threads Guide](docs/WORKER-THREADS.md)
- [Deployment Guide](docs/DEPLOYMENT.md)
- [Visual Diagrams](docs/DIAGRAMS.md)

### Development
- [Environment Variables](docs/ENVIRONMENT-VARIABLES.md)
- [Debugging Guide](docs/DEBUGGING.md)
- [HTTP & Networking](docs/HTTP-NETWORKING.md)
- [Process Management](docs/PROCESS-MANAGEMENT.md)
- [NPM Packages](docs/NPM-PACKAGES.md)

### Reference
- [FAQ](docs/FAQ.md)
- [What's New](WHATS-NEW.md)

## 📖 External Resources

- [Node.js Official Documentation](https://nodejs.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 📝 License

MIT License - feel free to use this project for learning and development.

---

<div align="center">

**Made with ❤️ by Arosha RJ**

⭐ Star this repo if you find it helpful!

</div>
