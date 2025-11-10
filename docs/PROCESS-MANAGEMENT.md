# Process Management in Node.js

## Process Object

### Basic Information

```typescript
// Process info
console.log(process.pid);           // Process ID
console.log(process.ppid);          // Parent process ID
console.log(process.platform);      // OS platform
console.log(process.arch);          // CPU architecture
console.log(process.version);       // Node.js version
console.log(process.versions);      // All versions
console.log(process.uptime());      // Uptime in seconds
```

### Command Line Arguments

```typescript
// process.argv contains command line arguments
// node app.js arg1 arg2
console.log(process.argv);
// ['node', '/path/to/app.js', 'arg1', 'arg2']

// Parse arguments
const args = process.argv.slice(2);
```

### Environment Variables

```typescript
console.log(process.env.NODE_ENV);
console.log(process.env.PORT);

// Set environment variable
process.env.MY_VAR = 'value';
```

---

## Process Events

```typescript
// Exit event
process.on('exit', (code) => {
  console.log(`Process exiting with code: ${code}`);
});

// Uncaught exception
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

// Unhandled promise rejection
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection:', reason);
  process.exit(1);
});

// SIGTERM signal
process.on('SIGTERM', () => {
  console.log('SIGTERM received');
  // Cleanup and exit
  process.exit(0);
});

// SIGINT signal (Ctrl+C)
process.on('SIGINT', () => {
  console.log('SIGINT received');
  process.exit(0);
});
```

---

## Memory Usage

```typescript
const usage = process.memoryUsage();

console.log({
  rss: `${Math.round(usage.rss / 1024 / 1024)}MB`,
  heapTotal: `${Math.round(usage.heapTotal / 1024 / 1024)}MB`,
  heapUsed: `${Math.round(usage.heapUsed / 1024 / 1024)}MB`,
  external: `${Math.round(usage.external / 1024 / 1024)}MB`,
  arrayBuffers: `${Math.round(usage.arrayBuffers / 1024 / 1024)}MB`
});
```

---

## CPU Usage

```typescript
const startUsage = process.cpuUsage();

// Do some work...

const endUsage = process.cpuUsage(startUsage);
console.log({
  user: endUsage.user,
  system: endUsage.system
});
```

---

## Working Directory

```typescript
// Get current directory
console.log(process.cwd());

// Change directory
process.chdir('/path/to/directory');
```

---

## Exit Codes

```typescript
// Exit with success
process.exit(0);

// Exit with error
process.exit(1);

// Set exit code without exiting immediately
process.exitCode = 1;
```

---

## Standard Streams

```typescript
// stdin - Standard input
process.stdin.on('data', (data) => {
  console.log(`Input: ${data}`);
});

// stdout - Standard output
process.stdout.write('Hello\n');

// stderr - Standard error
process.stderr.write('Error\n');
```

---

## Graceful Shutdown

```typescript
const server = app.listen(3000);

function gracefulShutdown(signal: string) {
  console.log(`${signal} received, closing server...`);
  
  server.close(() => {
    console.log('Server closed');
    
    // Close database connections
    db.close().then(() => {
      console.log('Database closed');
      process.exit(0);
    });
  });
  
  // Force shutdown after 30 seconds
  setTimeout(() => {
    console.error('Forced shutdown');
    process.exit(1);
  }, 30000);
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
```

---

## Process Monitoring

```typescript
// Monitor event loop lag
setInterval(() => {
  const start = Date.now();
  setImmediate(() => {
    const lag = Date.now() - start;
    if (lag > 100) {
      console.warn(`Event loop lag: ${lag}ms`);
    }
  });
}, 1000);

// Monitor memory
setInterval(() => {
  const usage = process.memoryUsage();
  const heapUsed = usage.heapUsed / 1024 / 1024;
  
  if (heapUsed > 500) {
    console.warn(`High memory usage: ${heapUsed}MB`);
  }
}, 5000);
```

---

## Best Practices

1. **Handle all signals** (SIGTERM, SIGINT)
2. **Implement graceful shutdown**
3. **Monitor memory and CPU**
4. **Log process events**
5. **Set proper exit codes**
6. **Clean up resources on exit**
7. **Use process managers** (PM2, systemd)
8. **Monitor event loop lag**
