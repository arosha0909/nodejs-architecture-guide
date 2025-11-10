# 🚀 Quick Start Guide

Get up and running with this Node.js architecture guide in minutes!

## Prerequisites

- Node.js >= 18.x
- npm or yarn
- Basic TypeScript knowledge

---

## Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd nodejs-complete-guide

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env

# 4. Build the project
npm run build
```

---

## Running Examples

### 1. Event Loop Example

```bash
# Run the event loop demonstration
npx ts-node src/examples/01-event-loop.ts
```

**What you'll learn:**
- Order of execution in the event loop
- Difference between setTimeout, setImmediate, and process.nextTick
- Microtask queue behavior

### 2. Event Loop Phases

```bash
npx ts-node src/examples/02-event-loop-phases.ts
```

**What you'll learn:**
- Detailed event loop phases
- Nested callbacks behavior
- I/O callbacks timing

### 3. Clustering

```bash
npx ts-node src/examples/03-clustering.ts
```

**What you'll learn:**
- How to utilize all CPU cores
- Load distribution across workers
- Fault tolerance with auto-restart

### 4. Async Patterns

```bash
npx ts-node src/examples/04-async-patterns.ts
```

**What you'll learn:**
- Sequential vs parallel execution
- Error handling patterns
- Promise combinators
- Async iteration best practices

### 5. Memory Management

```bash
npx ts-node src/examples/05-memory-management.ts
```

**What you'll learn:**
- Memory monitoring
- Avoiding memory leaks
- Proper resource cleanup
- Buffer management

### 6. Design Patterns

```bash
npx ts-node src/examples/06-design-patterns.ts
```

**What you'll learn:**
- Singleton pattern
- Factory pattern
- Observer pattern
- Dependency injection
- Middleware pattern

### 7. Worker Threads

```bash
npx ts-node src/workers/cpu-intensive-worker.ts
```

**What you'll learn:**
- CPU-intensive task handling
- Parallel execution with workers
- Main thread vs worker thread communication

### 8. Streams

```bash
npx ts-node src/streams/stream-examples.ts
```

**What you'll learn:**
- Readable, writable, and transform streams
- Backpressure handling
- Efficient file processing
- Piping streams

---

## Running the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Visit `http://localhost:3000` to see:
- Health check endpoint: `/health`
- API documentation: `/`

---

## Project Structure

```
nodejs-complete-guide/
├── src/
│   ├── config/              # Configuration (logger, etc.)
│   ├── controllers/         # HTTP request handlers
│   ├── services/            # Business logic
│   ├── repositories/        # Data access layer
│   ├── models/              # Data models
│   ├── middleware/          # Express middleware
│   ├── workers/             # Worker thread examples
│   ├── streams/             # Stream examples
│   ├── examples/            # Concept demonstrations
│   └── index.ts             # Application entry point
├── docs/                    # Documentation
│   ├── ARCHITECTURE.md      # Architecture deep dive
│   ├── BEST-PRACTICES.md    # Best practices guide
│   ├── PERFORMANCE.md       # Performance optimization
│   └── WORKER-THREADS.md    # Worker threads guide
└── README.md                # Main documentation
```

---

## Key Concepts Covered

### 1. Event Loop
- Understanding phases
- Microtasks vs macrotasks
- Non-blocking I/O

### 2. Worker Threads
- CPU-intensive tasks
- Parallel execution
- Thread communication

### 3. Clustering
- Multi-core utilization
- Load balancing
- Process management

### 4. Streams
- Memory efficiency
- Backpressure
- Transform streams

### 5. Architecture
- Layered architecture
- Dependency injection
- Separation of concerns

### 6. Best Practices
- Error handling
- Logging
- Security
- Performance

---

## Next Steps

1. **Read the Documentation**
   - [Architecture Guide](docs/ARCHITECTURE.md)
   - [Best Practices](docs/BEST-PRACTICES.md)
   - [Performance Guide](docs/PERFORMANCE.md)

2. **Run All Examples**
   - Experiment with the code
   - Modify parameters
   - Observe behavior changes

3. **Build Your Own**
   - Use this as a template
   - Implement your features
   - Follow the patterns

4. **Explore Advanced Topics**
   - Microservices
   - GraphQL
   - WebSockets
   - Message queues

---

## Common Commands

```bash
# Install dependencies
npm install

# Development mode
npm run dev

# Build TypeScript
npm run build

# Run production
npm start

# Lint code
npm run lint

# Format code
npm run format

# Run tests
npm test
```

---

## Troubleshooting

### Port Already in Use
```bash
# Change port in .env file
PORT=3001
```

### TypeScript Errors
```bash
# Rebuild the project
npm run build
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

---

## Support

For questions or issues:
1. Check the documentation in `/docs`
2. Review the examples in `/src/examples`
3. Read the inline code comments

---

**Happy Coding! 🎉**

*Made with ❤️ by Arosha RJ*
