/**
 * MEMORY MANAGEMENT EXAMPLES
 * 
 * Demonstrates memory leaks, monitoring, and best practices
 */

console.log('💾 Memory Management Examples\n');

// 1. MEMORY MONITORING
export function monitorMemory() {
  console.log('1️⃣ Memory Monitoring');
  
  const formatBytes = (bytes: number) => {
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
  };

  const usage = process.memoryUsage();
  
  console.log('   Memory Usage:');
  console.log(`   - RSS (Resident Set Size): ${formatBytes(usage.rss)}`);
  console.log(`   - Heap Total: ${formatBytes(usage.heapTotal)}`);
  console.log(`   - Heap Used: ${formatBytes(usage.heapUsed)}`);
  console.log(`   - External: ${formatBytes(usage.external)}`);
  console.log(`   - Array Buffers: ${formatBytes(usage.arrayBuffers)}\n`);
}

// 2. MEMORY LEAK EXAMPLE (BAD)
const leakyArray: any[] = [];

export function memoryLeakExample() {
  console.log('2️⃣ Memory Leak Example (BAD)');
  
  // This creates a memory leak!
  setInterval(() => {
    leakyArray.push(new Array(1000000).fill('leak'));
    console.log(`   ⚠️  Array size: ${leakyArray.length} (Memory leak!)`);
  }, 1000);
}

// 3. PROPER CLEANUP (GOOD)
export class ResourceManager {
  private resources: any[] = [];
  private interval?: NodeJS.Timeout;

  start() {
    console.log('3️⃣ Proper Resource Management (GOOD)');
    
    this.interval = setInterval(() => {
      this.resources.push(new Array(1000).fill('data'));
      console.log(`   ✅ Resources: ${this.resources.length}`);
      
      // Cleanup old resources
      if (this.resources.length > 10) {
        this.resources.shift();
        console.log('   🧹 Cleaned up old resource');
      }
    }, 1000);
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.resources = [];
      console.log('   ✅ Resources cleaned up\n');
    }
  }
}

// 4. WEAK REFERENCES
export function weakReferenceExample() {
  console.log('4️⃣ Weak References Example');
  
  const cache = new WeakMap();
  
  let user = { id: 1, name: 'John' };
  cache.set(user, { lastAccess: Date.now() });
  
  console.log('   ✅ User cached');
  
  // When user is no longer referenced, it can be garbage collected
  user = null as any;
  
  console.log('   ✅ User reference removed (can be GC\'d)\n');
}

// 5. BUFFER MANAGEMENT
export function bufferExample() {
  console.log('5️⃣ Buffer Management');
  
  // ❌ BAD: Creating many small buffers
  const badBuffers = [];
  for (let i = 0; i < 1000; i++) {
    badBuffers.push(Buffer.alloc(1024));
  }
  
  // ✅ GOOD: Reuse buffers with Buffer.allocUnsafe and pooling
  const poolSize = 8192;
  const pool = Buffer.allocUnsafe(poolSize);
  let offset = 0;
  
  function getBuffer(size: number): Buffer {
    if (offset + size > poolSize) {
      offset = 0; // Reset pool
    }
    const buffer = pool.slice(offset, offset + size);
    offset += size;
    return buffer;
  }
  
  console.log('   ✅ Buffer pooling implemented\n');
}

/**
 * MEMORY MANAGEMENT BEST PRACTICES:
 * 
 * 1. Monitor memory usage regularly
 * 2. Clean up event listeners
 * 3. Clear intervals and timeouts
 * 4. Use WeakMap/WeakSet for caches
 * 5. Implement proper resource cleanup
 * 6. Avoid global variables
 * 7. Use streams for large data
 * 8. Implement connection pooling
 * 9. Set memory limits: node --max-old-space-size=4096
 * 10. Use heap snapshots for debugging
 */

// Run examples
if (require.main === module) {
  monitorMemory();
  
  const manager = new ResourceManager();
  manager.start();
  
  setTimeout(() => {
    manager.stop();
    weakReferenceExample();
    bufferExample();
  }, 5000);
}
