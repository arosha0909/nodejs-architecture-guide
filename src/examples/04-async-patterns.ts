/**
 * ASYNC PATTERNS & BEST PRACTICES
 * 
 * Demonstrates various async patterns in Node.js
 */

console.log('⚡ Async Patterns Examples\n');

// Simulated async operations
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

async function fetchUser(id: number): Promise<any> {
  await delay(100);
  return { id, name: `User ${id}`, email: `user${id}@example.com` };
}

async function fetchPosts(userId: number): Promise<any[]> {
  await delay(150);
  return [
    { id: 1, userId, title: 'Post 1' },
    { id: 2, userId, title: 'Post 2' },
  ];
}

async function fetchComments(postId: number): Promise<any[]> {
  await delay(100);
  return [
    { id: 1, postId, text: 'Comment 1' },
    { id: 2, postId, text: 'Comment 2' },
  ];
}

// 1. SEQUENTIAL vs PARALLEL
export async function sequentialVsParallel() {
  console.log('1️⃣ Sequential vs Parallel Execution\n');

  // ❌ BAD: Sequential (slow)
  console.log('   Sequential (slow):');
  const start1 = Date.now();
  const user1 = await fetchUser(1);
  const user2 = await fetchUser(2);
  const user3 = await fetchUser(3);
  console.log(`   Time: ${Date.now() - start1}ms\n`);

  // ✅ GOOD: Parallel (fast)
  console.log('   Parallel (fast):');
  const start2 = Date.now();
  const [userA, userB, userC] = await Promise.all([
    fetchUser(1),
    fetchUser(2),
    fetchUser(3),
  ]);
  console.log(`   Time: ${Date.now() - start2}ms\n`);
}

// 2. ERROR HANDLING
export async function errorHandlingPatterns() {
  console.log('2️⃣ Error Handling Patterns\n');

  // ✅ GOOD: Try-catch with specific error handling
  try {
    const user = await fetchUser(1);
    console.log('   ✅ User fetched:', user.name);
  } catch (error) {
    if (error instanceof TypeError) {
      console.error('   ❌ Type error:', error.message);
    } else {
      console.error('   ❌ Unknown error:', error);
    }
  }

  // ✅ GOOD: Promise.allSettled for handling multiple promises
  const results = await Promise.allSettled([
    fetchUser(1),
    fetchUser(2),
    Promise.reject(new Error('Failed')),
  ]);

  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      console.log(`   ✅ Promise ${index + 1}: Success`);
    } else {
      console.log(`   ❌ Promise ${index + 1}: Failed - ${result.reason}`);
    }
  });
  console.log();
}

// 3. PROMISE COMBINATORS
export async function promiseCombinators() {
  console.log('3️⃣ Promise Combinators\n');

  // Promise.all - Wait for all (fails fast)
  console.log('   Promise.all:');
  const allResults = await Promise.all([
    fetchUser(1),
    fetchUser(2),
  ]);
  console.log(`   ✅ All completed: ${allResults.length} results\n`);

  // Promise.race - First to complete
  console.log('   Promise.race:');
  const raceResult = await Promise.race([
    fetchUser(1),
    fetchUser(2),
  ]);
  console.log(`   ✅ First completed: ${raceResult.name}\n`);

  // Promise.any - First to succeed
  console.log('   Promise.any:');
  const anyResult = await Promise.any([
    Promise.reject('Error 1'),
    fetchUser(1),
    fetchUser(2),
  ]);
  console.log(`   ✅ First success: ${anyResult.name}\n`);
}

// 4. ASYNC ITERATION
export async function asyncIteration() {
  console.log('4️⃣ Async Iteration\n');

  const userIds = [1, 2, 3, 4, 5];

  // ❌ BAD: forEach doesn't wait for async
  console.log('   ❌ forEach (doesn\'t wait):');
  userIds.forEach(async (id) => {
    const user = await fetchUser(id);
    console.log(`   User ${user.id}`);
  });

  await delay(200);

  // ✅ GOOD: for...of waits for each iteration
  console.log('\n   ✅ for...of (waits):');
  for (const id of userIds) {
    const user = await fetchUser(id);
    console.log(`   User ${user.id}`);
  }
  console.log();
}

// 5. PROMISE QUEUE (Rate Limiting)
export class PromiseQueue {
  private queue: Array<() => Promise<any>> = [];
  private running = 0;

  constructor(private concurrency: number) {}

  async add<T>(fn: () => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      this.queue.push(async () => {
        try {
          const result = await fn();
          resolve(result);
        } catch (error) {
          reject(error);
        }
      });
      this.process();
    });
  }

  private async process() {
    if (this.running >= this.concurrency || this.queue.length === 0) {
      return;
    }

    this.running++;
    const fn = this.queue.shift()!;
    
    await fn();
    
    this.running--;
    this.process();
  }
}

export async function promiseQueueExample() {
  console.log('5️⃣ Promise Queue (Rate Limiting)\n');

  const queue = new PromiseQueue(2); // Max 2 concurrent

  const tasks = [1, 2, 3, 4, 5].map((id) =>
    queue.add(async () => {
      console.log(`   Starting task ${id}`);
      await delay(100);
      console.log(`   Completed task ${id}`);
      return id;
    })
  );

  await Promise.all(tasks);
  console.log('   ✅ All tasks completed\n');
}

/**
 * ASYNC BEST PRACTICES:
 * 
 * 1. Use Promise.all for parallel execution
 * 2. Use try-catch for error handling
 * 3. Use Promise.allSettled when you need all results
 * 4. Avoid async in forEach, use for...of instead
 * 5. Implement rate limiting for API calls
 * 6. Use async/await over raw promises
 * 7. Handle promise rejections
 * 8. Avoid mixing callbacks and promises
 */

// Run examples
if (require.main === module) {
  (async () => {
    await sequentialVsParallel();
    await errorHandlingPatterns();
    await promiseCombinators();
    await asyncIteration();
    await promiseQueueExample();
  })();
}
