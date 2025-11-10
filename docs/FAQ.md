# Frequently Asked Questions

## General Questions

### What is Node.js?
Node.js is a JavaScript runtime built on Chrome's V8 engine that allows you to run JavaScript on the server side. It uses an event-driven, non-blocking I/O model.

### Is Node.js single-threaded?
Yes and no. The JavaScript execution is single-threaded, but Node.js uses multiple threads internally (via libuv) for I/O operations and has Worker Threads for CPU-intensive tasks.

### When should I use Node.js?
Node.js is great for:
- Real-time applications (chat, gaming)
- RESTful APIs
- Microservices
- Streaming applications
- I/O-heavy applications

Avoid for:
- CPU-intensive applications (unless using Worker Threads)
- Heavy computational tasks

---

## Event Loop

### What is the Event Loop?
The Event Loop is the mechanism that handles asynchronous operations in Node.js. It continuously checks for and executes callbacks from various queues.

### What's the difference between setTimeout and setImmediate?
- `setTimeout(fn, 0)`: Executes in the timers phase
- `setImmediate(fn)`: Executes in the check phase

In I/O callbacks, `setImmediate` always executes first.

### What is process.nextTick()?
`process.nextTick()` schedules a callback to execute before the next event loop phase, even before microtasks.


---

## Performance

### How can I improve Node.js performance?
1. Use clustering to utilize all CPU cores
2. Implement caching (Redis, in-memory)
3. Use connection pooling
4. Enable compression
5. Optimize database queries
6. Use Worker Threads for CPU-intensive tasks
7. Implement proper error handling
8. Use streams for large data

### What is clustering?
Clustering allows you to create multiple Node.js processes (workers) that share the same port, utilizing all CPU cores.

### When should I use Worker Threads?
Use Worker Threads for:
- Image/video processing
- Data encryption/decryption
- Complex calculations
- Large file parsing

Don't use for I/O operations (already non-blocking).

---

## Memory Management

### How do I prevent memory leaks?
1. Clean up event listeners
2. Clear intervals and timeouts
3. Use WeakMap/WeakSet for caches
4. Avoid global variables
5. Implement proper resource cleanup
6. Monitor memory usage

### How do I monitor memory usage?
```javascript
console.log(process.memoryUsage());
```

### What is garbage collection?
Automatic memory management that frees up memory occupied by objects no longer in use.

---

## Error Handling

### How should I handle errors in async/await?
```javascript
try {
  const result = await asyncOperation();
} catch (error) {
  // Handle error
}
```

### What are operational vs programmer errors?
- **Operational errors**: Expected errors (network issues, validation)
- **Programmer errors**: Bugs in code (null reference, type errors)

### Should I use try-catch everywhere?
Use try-catch for async operations. For synchronous code, let errors bubble up to a centralized error handler.

---

## Security

### How do I secure my Node.js application?
1. Validate all input
2. Use environment variables for secrets
3. Implement rate limiting
4. Use HTTPS
5. Set security headers (helmet)
6. Keep dependencies updated
7. Use parameterized queries
8. Implement authentication/authorization

### What is helmet?
Helmet is middleware that sets various HTTP headers to help protect your app from common vulnerabilities.

---

## Deployment

### How do I deploy Node.js to production?
1. Use process managers (PM2)
2. Enable clustering
3. Set up monitoring
4. Configure logging
5. Use environment variables
6. Implement health checks
7. Set up CI/CD

### What is PM2?
PM2 is a production process manager for Node.js with built-in load balancing, monitoring, and auto-restart.

---

## Testing

### What testing frameworks should I use?
- **Unit tests**: Jest, Mocha
- **Integration tests**: Supertest
- **E2E tests**: Cypress, Playwright

### How much test coverage should I aim for?
Aim for 80%+ coverage, but focus on critical paths and business logic.

---

## Best Practices

### Should I use CommonJS or ES Modules?
ES Modules are the future, but CommonJS is still widely used. Choose based on your project needs and compatibility.

### How do I structure my Node.js project?
Use layered architecture:
- Controllers (HTTP handling)
- Services (business logic)
- Repositories (data access)
- Models (data structures)

### Should I use TypeScript?
Yes! TypeScript provides:
- Type safety
- Better IDE support
- Easier refactoring
- Self-documenting code

---

## Troubleshooting

### My application is slow. What should I check?
1. Event loop lag
2. Memory usage
3. Database query performance
4. Network latency
5. Blocking operations
6. Inefficient algorithms

### How do I debug memory leaks?
1. Use heap snapshots
2. Monitor memory over time
3. Use profiling tools (Chrome DevTools)
4. Check for unclosed connections
5. Review event listeners

### Port already in use error?
```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 <PID>
```

---

## Advanced Topics

### What is backpressure?
Backpressure occurs when data is produced faster than it can be consumed. Streams handle this automatically.

### What is the difference between fork() and spawn()?
- `fork()`: Creates a new Node.js process
- `spawn()`: Creates a new system process

### How do I handle file uploads?
Use middleware like `multer` for handling multipart/form-data.

### Can I use Node.js for machine learning?
Yes, but Python is more common. Node.js can be used with TensorFlow.js or by calling Python scripts.

---

## Resources

### Where can I learn more?
- [Node.js Official Docs](https://nodejs.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [MDN Web Docs](https://developer.mozilla.org/)
- This repository's documentation!

### How do I stay updated?
- Follow Node.js blog
- Join Node.js communities
- Attend conferences
- Read release notes

---

**Have more questions?** Open an issue or start a discussion!
