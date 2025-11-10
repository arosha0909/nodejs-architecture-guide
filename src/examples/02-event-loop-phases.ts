/**
 * EVENT LOOP PHASES DETAILED EXAMPLE
 * 
 * Demonstrates all phases of the event loop with nested callbacks
 */

import fs from 'fs';
import { logger } from '../config/logger';

console.log('📊 Event Loop Phases Example\n');

// Timers Phase
setTimeout(() => {
  console.log('⏰ Timer 1: setTimeout 0ms');
  
  // Nested nextTick
  process.nextTick(() => {
    console.log('  ↳ nextTick inside setTimeout');
  });
}, 0);

setTimeout(() => {
  console.log('⏰ Timer 2: setTimeout 100ms');
}, 100);

// I/O Callbacks
fs.readFile(__filename, () => {
  console.log('📁 I/O: File read complete');
  
  // Check phase from I/O callback
  setImmediate(() => {
    console.log('  ↳ setImmediate inside I/O callback');
  });
  
  // Timer from I/O callback
  setTimeout(() => {
    console.log('  ↳ setTimeout inside I/O callback');
  }, 0);
});

// Check Phase
setImmediate(() => {
  console.log('✅ Check: setImmediate 1');
});

setImmediate(() => {
  console.log('✅ Check: setImmediate 2');
});

// Microtasks
Promise.resolve().then(() => {
  console.log('🔄 Microtask: Promise 1');
}).then(() => {
  console.log('🔄 Microtask: Promise 2 (chained)');
});

// Next Tick
process.nextTick(() => {
  console.log('⚡ NextTick: First');
  
  process.nextTick(() => {
    console.log('  ↳ NextTick: Nested');
  });
});

console.log('🏁 Synchronous code finished\n');
