/**
 * WORKER THREADS EXAMPLE
 * 
 * Demonstrates how to use Worker Threads for CPU-intensive tasks
 * to avoid blocking the main event loop
 */

import { Worker, isMainThread, parentPort, workerData } from 'worker_threads';
import { logger } from '../config/logger';

// CPU-intensive function: Calculate Fibonacci
function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

if (isMainThread) {
  // MAIN THREAD CODE
  console.log('🧵 Worker Threads Example\n');
  
  const runWorker = (workerData: any): Promise<any> => {
    return new Promise((resolve, reject) => {
      const worker = new Worker(__filename, { workerData });
      
      worker.on('message', resolve);
      worker.on('error', reject);
      worker.on('exit', (code) => {
        if (code !== 0) {
          reject(new Error(`Worker stopped with exit code ${code}`));
        }
      });
    });
  };

  // Example: Calculate Fibonacci in parallel
  async function demonstrateWorkers() {
    console.log('Main thread: Starting CPU-intensive calculations...');
    const startTime = Date.now();
    
    // Run multiple calculations in parallel using workers
    const results = await Promise.all([
      runWorker({ n: 40, id: 1 }),
      runWorker({ n: 38, id: 2 }),
      runWorker({ n: 39, id: 3 }),
    ]);
    
    const duration = Date.now() - startTime;
    
    console.log('\n✅ All calculations complete!');
    results.forEach((result) => {
      console.log(`Worker ${result.id}: fibonacci(${result.n}) = ${result.result}`);
    });
    console.log(`Total time: ${duration}ms\n`);
    
    // Demonstrate that main thread wasn't blocked
    console.log('Main thread was free to handle other tasks during calculation!');
  }

  demonstrateWorkers().catch(console.error);
  
} else {
  // WORKER THREAD CODE
  const { n, id } = workerData;
  
  console.log(`Worker ${id}: Calculating fibonacci(${n})...`);
  const result = fibonacci(n);
  
  // Send result back to main thread
  parentPort?.postMessage({ id, n, result });
}

export { fibonacci };
