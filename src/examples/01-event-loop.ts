/**
 * EVENT LOOP DEMONSTRATION
 * 
 * This example demonstrates the order of execution in Node.js Event Loop
 * 
 * Order of execution:
 * 1. Synchronous code
 * 2. process.nextTick()
 * 3. Promise microtasks
 * 4. setTimeout (timers phase)
 * 5. setImmediate (check phase)
 */

console.log('🚀 Event Loop Example Started\n');

// 1. Synchronous code - executes first
console.log('1. Synchronous: Start');

// 2. setTimeout - goes to timers phase
setTimeout(() => {
  console.log('4. setTimeout: Timer callback (0ms)');
}, 0);

// 3. setImmediate - goes to check phase
setImmediate(() => {
  console.log('5. setImmediate: Check phase callback');
});

// 4. Promise - microtask queue (executes before timers)
Promise.resolve().then(() => {
  console.log('3. Promise: Microtask');
});

// 5. process.nextTick - executes before microtasks
process.nextTick(() => {
  console.log('2. process.nextTick: Next tick queue');
});

console.log('1. Synchronous: End\n');

/**
 * EXPECTED OUTPUT:
 * 1. Synchronous: Start
 * 1. Synchronous: End
 * 2. process.nextTick: Next tick queue
 * 3. Promise: Microtask
 * 4. setTimeout: Timer callback (0ms)
 * 5. setImmediate: Check phase callback
 */
