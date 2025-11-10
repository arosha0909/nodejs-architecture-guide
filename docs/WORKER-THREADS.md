# Worker Threads Guide

## What are Worker Threads?

Worker Threads allow you to run JavaScript operations in parallel on separate threads, preventing CPU-intensive tasks from blocking the main event loop.

## When to Use Worker Threads

✅ **Use for:**
- Image/video processing
- Data encryption/decryption
- Complex mathematical calculations
- Data compression
- Large file parsing

❌ **Don't use for:**
- I/O operations (already non-blocking)
- Simple calculations
- Database queries

---

## Basic Example

```typescript
import { Worker, isMainThread, parentPort, workerData } from 'worker_threads';

if (isMainThread) {
  // Main thread code
  const worker = new Worker(__filename, {
    workerData: { num: 42 }
  });

  worker.on('message', (result) => {
    console.log('Result:', result);
  });

  worker.on('error', (error) => {
    console.error('Worker error:', error);
  });

  worker.on('exit', (code) => {
    console.log(`Worker exited with code ${code}`);
  });

} else {
  // Worker thread code
  const { num } = workerData;
  const result = heavyComputation(num);
  parentPort?.postMessage(result);
}
```

---

## Communication Patterns

### 1. One-Way Communication

```typescript
// Main thread
worker.postMessage({ task: 'process', data: [1, 2, 3] });

// Worker thread
parentPort?.on('message', (msg) => {
  const result = processData(msg.data);
  parentPort?.postMessage(result);
});
```

### 2. Two-Way Communication

```typescript
// Main thread
worker.on('message', (msg) => {
  if (msg.type === 'request') {
    worker.postMessage({ type: 'response', data: 'OK' });
  }
});

// Worker thread
parentPort?.postMessage({ type: 'request' });
parentPort?.on('message', (msg) => {
  if (msg.type === 'response') {
    console.log('Got response:', msg.data);
  }
});
```

---

## Worker Pool Pattern

```typescript
class WorkerPool {
  private workers: Worker[] = [];
  private queue: Array<{ data: any; resolve: Function; reject: Function }> = [];

  constructor(private poolSize: number, private workerScript: string) {
    for (let i = 0; i < poolSize; i++) {
      this.createWorker();
    }
  }

  private createWorker() {
    const worker = new Worker(this.workerScript);
    
    worker.on('message', (result) => {
      this.workers.push(worker);
      this.processQueue();
    });

    worker.on('error', (error) => {
      console.error('Worker error:', error);
    });

    this.workers.push(worker);
  }

  async execute(data: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.queue.push({ data, resolve, reject });
      this.processQueue();
    });
  }

  private processQueue() {
    if (this.queue.length === 0 || this.workers.length === 0) {
      return;
    }

    const worker = this.workers.pop()!;
    const { data, resolve, reject } = this.queue.shift()!;

    worker.once('message', resolve);
    worker.once('error', reject);
    worker.postMessage(data);
  }

  terminate() {
    this.workers.forEach(worker => worker.terminate());
  }
}
```

---

## Shared Memory

Use `SharedArrayBuffer` for sharing memory between threads:

```typescript
// Main thread
const sharedBuffer = new SharedArrayBuffer(1024);
const sharedArray = new Int32Array(sharedBuffer);

const worker = new Worker('./worker.js', {
  workerData: { sharedBuffer }
});

// Worker thread
const { sharedBuffer } = workerData;
const sharedArray = new Int32Array(sharedBuffer);
sharedArray[0] = 42; // Modify shared memory
```

---

## Best Practices

1. **Reuse Workers**: Creating workers is expensive
2. **Use Worker Pools**: Limit the number of concurrent workers
3. **Handle Errors**: Always listen for error events
4. **Clean Up**: Terminate workers when done
5. **Avoid Shared State**: Use message passing instead
6. **Monitor Performance**: Track worker creation and execution time

---

## Performance Comparison

```typescript
// Without Worker Threads (blocking)
console.time('blocking');
for (let i = 0; i < 4; i++) {
  fibonacci(40);
}
console.timeEnd('blocking'); // ~8000ms

// With Worker Threads (parallel)
console.time('parallel');
await Promise.all([
  runWorker(40),
  runWorker(40),
  runWorker(40),
  runWorker(40)
]);
console.timeEnd('parallel'); // ~2000ms (4x faster!)
```

---

## Common Pitfalls

1. **Creating Too Many Workers**: Limit to CPU core count
2. **Not Handling Errors**: Always add error listeners
3. **Memory Leaks**: Terminate workers properly
4. **Serialization Overhead**: Large data transfer is slow
5. **Using for I/O**: I/O is already non-blocking

---

## Debugging Worker Threads

```bash
# Enable inspector for workers
node --inspect-brk --inspect-port=9229 app.js

# Chrome DevTools will show all threads
```
