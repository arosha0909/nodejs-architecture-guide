/**
 * CLUSTERING EXAMPLE
 * 
 * Demonstrates how to use Node.js Cluster module to utilize all CPU cores
 * and handle more concurrent requests
 */

import cluster from 'cluster';
import os from 'os';
import express from 'express';
import { logger } from '../config/logger';

const PORT = 3001;
const numCPUs = os.cpus().length;

if (cluster.isPrimary) {
  console.log('🎯 Clustering Example\n');
  console.log(`Master process ${process.pid} is running`);
  console.log(`CPU cores available: ${numCPUs}\n`);

  // Fork workers for each CPU core
  for (let i = 0; i < numCPUs; i++) {
    const worker = cluster.fork();
    console.log(`✅ Worker ${worker.process.pid} started`);
  }

  // Handle worker exit
  cluster.on('exit', (worker, code, signal) => {
    console.log(`❌ Worker ${worker.process.pid} died`);
    console.log('🔄 Starting a new worker...');
    cluster.fork();
  });

  // Track worker messages
  cluster.on('message', (worker, message) => {
    console.log(`📨 Message from worker ${worker.process.pid}:`, message);
  });

} else {
  // WORKER PROCESS
  const app = express();

  app.get('/', (req, res) => {
    res.json({
      message: 'Hello from clustered Node.js!',
      worker: process.pid,
      memory: process.memoryUsage(),
    });
  });

  app.get('/heavy', (req, res) => {
    // Simulate CPU-intensive task
    let sum = 0;
    for (let i = 0; i < 1e8; i++) {
      sum += i;
    }
    
    res.json({
      message: 'Heavy computation complete',
      worker: process.pid,
      result: sum,
    });
  });

  app.listen(PORT, () => {
    console.log(`Worker ${process.pid} listening on port ${PORT}`);
  });
}

/**
 * BENEFITS OF CLUSTERING:
 * 
 * 1. Utilizes all CPU cores
 * 2. Increases throughput
 * 3. Provides fault tolerance (auto-restart on crash)
 * 4. Better load distribution
 * 
 * WHEN TO USE:
 * - Production environments
 * - High-traffic applications
 * - CPU-bound operations
 */
