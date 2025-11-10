# Debugging Node.js Applications

## Built-in Debugger

### Command Line

```bash
# Start with debugger
node inspect app.js

# Debugger commands
cont, c - Continue execution
next, n - Step next
step, s - Step in
out, o - Step out
pause - Pause execution
```

---

## Chrome DevTools

```bash
# Start with inspector
node --inspect app.js

# With break on start
node --inspect-brk app.js

# Open chrome://inspect in Chrome
```

---

## VS Code Debugging

### launch.json

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Program",
      "skipFiles": ["<node_internals>/**"],
      "program": "${workspaceFolder}/src/index.ts",
      "preLaunchTask": "tsc: build - tsconfig.json",
      "outFiles": ["${workspaceFolder}/dist/**/*.js"]
    }
  ]
}
```

---

## Console Debugging

```typescript
// Basic logging
console.log('Message');
console.error('Error');
console.warn('Warning');
console.info('Info');

// Formatted output
console.table([{ name: 'John', age: 30 }]);

// Timing
console.time('operation');
// ... code ...
console.timeEnd('operation');

// Stack trace
console.trace('Trace point');

// Grouping
console.group('Group');
console.log('Item 1');
console.log('Item 2');
console.groupEnd();
```

---

## Debug Module

```typescript
import debug from 'debug';

const log = debug('app:server');
const error = debug('app:error');

log('Server starting...');
error('Connection failed');

// Run with: DEBUG=app:* node app.js
```

---

## Memory Profiling

```bash
# Generate heap snapshot
node --inspect app.js

# In Chrome DevTools:
# 1. Go to Memory tab
# 2. Take heap snapshot
# 3. Compare snapshots to find leaks
```

---

## CPU Profiling

```bash
# Generate CPU profile
node --prof app.js

# Process profile
node --prof-process isolate-*.log > processed.txt
```

---

## Error Stack Traces

```typescript
// Better stack traces
Error.stackTraceLimit = 50;

// Custom error with stack
class CustomError extends Error {
  constructor(message: string) {
    super(message);
    Error.captureStackTrace(this, CustomError);
  }
}
```

---

## Debugging Async Code

```typescript
// Use async_hooks for tracking
import async_hooks from 'async_hooks';

const hook = async_hooks.createHook({
  init(asyncId, type, triggerAsyncId) {
    console.log(`${type}(${asyncId}): trigger: ${triggerAsyncId}`);
  }
});

hook.enable();
```

---

## Common Issues

### Memory Leaks
- Event listeners not removed
- Global variables accumulating
- Closures holding references
- Timers not cleared

### Performance Issues
- Blocking event loop
- Inefficient algorithms
- Too many synchronous operations
- Large object allocations

---

## Debugging Tools

1. **Node Inspector** - Chrome DevTools integration
2. **ndb** - Improved debugging experience
3. **Clinic.js** - Performance profiling
4. **0x** - Flamegraph profiling
5. **Trace** - Async stack traces
