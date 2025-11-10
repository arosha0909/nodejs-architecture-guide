# Performance Optimization Guide

## Table of Contents
1. [Profiling](#profiling)
2. [Memory Optimization](#memory-optimization)
3. [CPU Optimization](#cpu-optimization)
4. [I/O Optimization](#io-optimization)
5. [Caching Strategies](#caching-strategies)

---

## Profiling

### 1. Built-in Profiler

```bash
# Generate CPU profile
node --prof app.js

# Process the profile
node --prof-process isolate-*.log > processed.txt
```

### 2. Chrome DevTools

```bash
node --inspect app.js
# Open chrome://inspect in Chrome
```

### 3. Clinic.js

```bash
npm install -g clinic

# CPU profiling
clinic doctor -- node app.js

# Memory profiling
clinic heapprofiler -- node app.js

# Event loop monitoring
clinic bubbleprof -- node app.js
```

---

## Memory Optimization

### 1. Monitor Memory Usage

```typescript
function logMemoryUsage() {
  const usage = process.memoryUsage();
  console.log({
    rss: `${Math.round(usage.rss / 1024 / 1024)}MB`,
    heapTotal: `${Math.round(usage.heapTotal / 1024 / 1024)}MB`,
    heapUsed: `${Math.round(usage.heapUsed / 1024 / 1024)}MB`,
    external: `${Math.round(usage.external / 1024 / 1024)}MB`
  });
}

setInterval(logMemoryUsage, 5000);
```

### 2. Avoid Memory Leaks

```typescript
// ❌ Bad: Memory leak
const cache = {};
app.get('/user/:id', (req, res) => {
  cache[req.params.id] = fetchUser(req.params.id);
  res.json(cache[req.params.id]);
});

// ✅ Good: Use LRU cache with size limit
import LRU from 'lru-cache';
const cache = new LRU({ max: 500, maxAge: 1000 * 60 * 60 });

app.get('/user/:id', (req, res) => {
  let user = cache.get(req.params.id);
  if (!user) {
    user = fetchUser(req.params.id);
    cache.set(req.params.id, user);
  }
  res.json(user);
});
```

### 3. Use Streams for Large Data

```typescript
// ❌ Bad: Load entire file into memory
const data = fs.readFileSync('large-file.txt');
res.send(data);

// ✅ Good: Stream the file
const stream = fs.createReadStream('large-file.txt');
stream.pipe(res);
```

### 4. Increase Heap Size

```bash
# Default: ~1.5GB
node --max-old-space-size=4096 app.js  # 4GB
```

---

## CPU Optimization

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

### 2. Offload CPU-Intensive Tasks

```typescript
// Use Worker Threads
import { Worker } from 'worker_threads';

function runWorker(data) {
  return new Promise((resolve, reject) => {
    const worker = new Worker('./cpu-worker.js', { workerData: data });
    worker.on('message', resolve);
    worker.on('error', reject);
  });
}
```

### 3. Optimize Algorithms

```typescript
// ❌ Bad: O(n²)
function findDuplicates(arr) {
  const duplicates = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) duplicates.push(arr[i]);
    }
  }
  return duplicates;
}

// ✅ Good: O(n)
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();
  for (const item of arr) {
    if (seen.has(item)) duplicates.add(item);
    seen.add(item);
  }
  return Array.from(duplicates);
}
```

---

## I/O Optimization

### 1. Connection Pooling

```typescript
// Database connection pool
import { Pool } from 'pg';

const pool = new Pool({
  max: 20,                    // Maximum connections
  idleTimeoutMillis: 30000,   // Close idle connections
  connectionTimeoutMillis: 2000
});

// Reuse connections
async function query(sql, params) {
  const client = await pool.connect();
  try {
    return await client.query(sql, params);
  } finally {
    client.release();
  }
}
```

### 2. Batch Operations

```typescript
// ❌ Bad: Multiple queries
for (const user of users) {
  await db.insert('users', user);
}

// ✅ Good: Single batch query
await db.batchInsert('users', users);
```

### 3. Use Keep-Alive

```typescript
import http from 'http';

const agent = new http.Agent({
  keepAlive: true,
  maxSockets: 50
});

// Reuse connections
fetch('http://api.example.com', { agent });
```

---

## Caching Strategies

### 1. In-Memory Cache

```typescript
import NodeCache from 'node-cache';

const cache = new NodeCache({
  stdTTL: 600,           // 10 minutes
  checkperiod: 120,      // Check for expired keys every 2 minutes
  useClones: false       // Don't clone objects (faster)
});

async function getData(key) {
  let data = cache.get(key);
  if (!data) {
    data = await fetchFromDB(key);
    cache.set(key, data);
  }
  return data;
}
```

### 2. Redis Cache

```typescript
import Redis from 'ioredis';

const redis = new Redis();

async function getCachedData(key) {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);
  
  const data = await fetchFromDB(key);
  await redis.setex(key, 3600, JSON.stringify(data));
  return data;
}
```

### 3. HTTP Caching

```typescript
app.get('/api/data', (req, res) => {
  res.set({
    'Cache-Control': 'public, max-age=300',  // 5 minutes
    'ETag': generateETag(data)
  });
  res.json(data);
});
```

---

## Compression

```typescript
import compression from 'compression';

app.use(compression({
  level: 6,              // Compression level (0-9)
  threshold: 1024,       // Only compress responses > 1KB
  filter: (req, res) => {
    if (req.headers['x-no-compression']) {
      return false;
    }
    return compression.filter(req, res);
  }
}));
```

---

## Database Optimization

### 1. Use Indexes

```sql
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_post_user_id ON posts(user_id);
```

### 2. Select Only Needed Fields

```typescript
// ❌ Bad
const users = await db.query('SELECT * FROM users');

// ✅ Good
const users = await db.query('SELECT id, name, email FROM users');
```

### 3. Use Pagination

```typescript
app.get('/users', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 20;
  const offset = (page - 1) * limit;
  
  const users = await db.query(
    'SELECT * FROM users LIMIT $1 OFFSET $2',
    [limit, offset]
  );
  
  res.json(users);
});
```

---

## Monitoring

### 1. Event Loop Lag

```typescript
import { performance } from 'perf_hooks';

let lastCheck = performance.now();

setInterval(() => {
  const now = performance.now();
  const lag = now - lastCheck - 1000;
  
  if (lag > 100) {
    console.warn(`Event loop lag: ${lag}ms`);
  }
  
  lastCheck = now;
}, 1000);
```

### 2. Response Time

```typescript
app.use((req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.url} - ${duration}ms`);
  });
  
  next();
});
```

---

## Benchmarking

```typescript
import { performance } from 'perf_hooks';

function benchmark(fn, iterations = 1000) {
  const start = performance.now();
  
  for (let i = 0; i < iterations; i++) {
    fn();
  }
  
  const end = performance.now();
  const avg = (end - start) / iterations;
  
  console.log(`Average: ${avg.toFixed(3)}ms`);
}

benchmark(() => {
  // Your code here
});
```
