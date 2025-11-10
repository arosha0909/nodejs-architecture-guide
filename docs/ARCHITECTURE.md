# Node.js Architecture Deep Dive

## Table of Contents
1. [Event Loop](#event-loop)
2. [Thread Pool](#thread-pool)
3. [V8 Engine](#v8-engine)
4. [libuv](#libuv)
5. [Module System](#module-system)

---

## Event Loop

The Event Loop is the core mechanism that makes Node.js non-blocking and asynchronous.

### How It Works

```
┌───────────────────────────┐
┌─>│           timers          │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     pending callbacks     │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │       idle, prepare       │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │           poll            │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │           check           │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
└──┤      close callbacks      │
   └───────────────────────────┘
```

### Phases Explained

1. **Timers**: Executes callbacks scheduled by `setTimeout()` and `setInterval()`
2. **Pending Callbacks**: Executes I/O callbacks deferred to the next loop iteration
3. **Idle, Prepare**: Internal use only
4. **Poll**: Retrieves new I/O events; executes I/O related callbacks
5. **Check**: `setImmediate()` callbacks are invoked here
6. **Close Callbacks**: Close event callbacks (e.g., `socket.on('close', ...)`)

### Microtasks

Between each phase, Node.js checks for microtasks:
- `process.nextTick()` callbacks (highest priority)
- Promise callbacks

---

## Thread Pool

Node.js uses a thread pool (via libuv) for certain operations:

### Operations Using Thread Pool
- File system operations (fs module)
- DNS lookups (dns.lookup())
- Crypto operations
- Compression (zlib)

### Default Configuration
- Default size: 4 threads
- Can be changed: `process.env.UV_THREADPOOL_SIZE = 8`

---

## V8 Engine

V8 is Google's JavaScript engine that powers Node.js.

### Key Features
- Just-In-Time (JIT) compilation
- Garbage collection
- Hidden classes for optimization
- Inline caching

### Memory Management
```
┌─────────────────────────────┐
│       Heap Memory           │
├─────────────────────────────┤
│   New Space (Young Gen)     │  ← Short-lived objects
├─────────────────────────────┤
│   Old Space (Old Gen)       │  ← Long-lived objects
├─────────────────────────────┤
│   Large Object Space        │  ← Objects > 1MB
├─────────────────────────────┤
│   Code Space                │  ← JIT compiled code
└─────────────────────────────┘
```

---

## libuv

libuv is a C library that provides:
- Event loop
- Asynchronous I/O
- Thread pool
- Cross-platform abstractions

### Architecture
```
┌──────────────────────────────┐
│     Node.js Application      │
├──────────────────────────────┤
│      Node.js Bindings        │
├──────────────────────────────┤
│  V8 Engine  │     libuv      │
└──────────────────────────────┘
```

---

## Module System

### CommonJS (Default)
```javascript
// Exporting
module.exports = { func1, func2 };

// Importing
const myModule = require('./myModule');
```

### ES Modules
```javascript
// Exporting
export const func1 = () => {};
export default myClass;

// Importing
import myClass, { func1 } from './myModule.js';
```

### Module Resolution
1. Core modules (e.g., 'fs', 'http')
2. File modules (e.g., './myModule')
3. node_modules folders

---

## Best Practices

1. **Don't Block the Event Loop**
   - Avoid CPU-intensive operations in main thread
   - Use Worker Threads for heavy computations

2. **Handle Errors Properly**
   - Always handle promise rejections
   - Use try-catch with async/await

3. **Use Streams for Large Data**
   - More memory efficient
   - Better performance

4. **Implement Clustering**
   - Utilize all CPU cores
   - Better fault tolerance

5. **Monitor Performance**
   - Use profiling tools
   - Track memory usage
   - Monitor event loop lag
