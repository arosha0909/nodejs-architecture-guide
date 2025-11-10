/**
 * TIMERS IN NODE.JS
 * 
 * Understanding setTimeout, setInterval, setImmediate, and process.nextTick
 */

console.log('⏰ Timers in Node.js\n');

// 1. setTimeout - Execute after delay
export function setTimeoutExample() {
  console.log('1️⃣ setTimeout\n');

  console.log('   Start');
  
  const timeoutId = setTimeout(() => {
    console.log('   Executed after 1 second');
  }, 1000);

  // Can be cancelled
  // clearTimeout(timeoutId);
  
  console.log('   Timeout scheduled\n');
}

// 2. setInterval - Execute repeatedly
export function setIntervalExample() {
  console.log('2️⃣ setInterval\n');

  let count = 0;
  
  const intervalId = setInterval(() => {
    count++;
    console.log(`   Interval execution ${count}`);
    
    if (count === 3) {
      clearInterval(intervalId);
      console.log('   Interval cleared\n');
    }
  }, 500);
}

// 3. setImmediate - Execute in check phase
export function setImmediateExample() {
  console.log('3️⃣ setImmediate\n');

  console.log('   Synchronous');
  
  setImmediate(() => {
    console.log('   setImmediate callback');
  });
  
  console.log('   More synchronous code\n');
}

// 4. process.nextTick - Execute before next phase
export function nextTickExample() {
  console.log('4️⃣ process.nextTick\n');

  console.log('   Synchronous');
  
  process.nextTick(() => {
    console.log('   nextTick callback');
  });
  
  console.log('   More synchronous code\n');
}

// 5. Comparison of all timers
export function comparisonExample() {
  console.log('5️⃣ Timer Comparison\n');

  console.log('   1. Synchronous start');

  setTimeout(() => {
    console.log('   4. setTimeout (0ms)');
  }, 0);

  setImmediate(() => {
    console.log('   5. setImmediate');
  });

  process.nextTick(() => {
    console.log('   2. process.nextTick');
  });

  Promise.resolve().then(() => {
    console.log('   3. Promise microtask');
  });

  console.log('   1. Synchronous end\n');
}

// 6. Recursive setTimeout vs setInterval
export function recursiveTimers() {
  console.log('6️⃣ Recursive setTimeout vs setInterval\n');

  // setInterval - Fixed interval (may overlap)
  let intervalCount = 0;
  const interval = setInterval(() => {
    intervalCount++;
    console.log(`   setInterval: ${intervalCount}`);
    if (intervalCount === 3) clearInterval(interval);
  }, 100);

  // Recursive setTimeout - Waits for completion
  let timeoutCount = 0;
  function recursiveTimeout() {
    timeoutCount++;
    console.log(`   setTimeout: ${timeoutCount}`);
    if (timeoutCount < 3) {
      setTimeout(recursiveTimeout, 100);
    }
  }
  setTimeout(recursiveTimeout, 100);

  setTimeout(() => console.log(), 500);
}

// 7. Timer with Promises
export async function timerPromises() {
  console.log('7️⃣ Timer with Promises\n');

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  console.log('   Start');
  await delay(500);
  console.log('   After 500ms');
  await delay(500);
  console.log('   After 1000ms\n');
}

// 8. Accurate timing considerations
export function timingAccuracy() {
  console.log('8️⃣ Timing Accuracy\n');

  const start = Date.now();

  setTimeout(() => {
    const actual = Date.now() - start;
    console.log(`   Requested: 100ms`);
    console.log(`   Actual: ${actual}ms`);
    console.log('   (May vary due to event loop)\n');
  }, 100);
}

// 9. Immediate execution pattern
export function immediateExecution() {
  console.log('9️⃣ Immediate Execution Pattern\n');

  // IIFE with setImmediate for async work
  (function processItems() {
    const items = [1, 2, 3, 4, 5];
    let index = 0;

    function processNext() {
      if (index < items.length) {
        console.log(`   Processing item: ${items[index]}`);
        index++;
        setImmediate(processNext); // Don't block event loop
      } else {
        console.log('   All items processed\n');
      }
    }

    processNext();
  })();
}

/**
 * EXECUTION ORDER:
 * 
 * 1. Synchronous code
 * 2. process.nextTick() callbacks
 * 3. Promise microtasks
 * 4. setTimeout/setInterval (timers phase)
 * 5. setImmediate (check phase)
 * 
 * BEST PRACTICES:
 * 
 * 1. Use setTimeout for delays
 * 2. Use setInterval for repeated tasks (but consider recursive setTimeout)
 * 3. Use setImmediate for deferring work
 * 4. Use process.nextTick sparingly (can starve event loop)
 * 5. Always clear timers when done
 * 6. Consider using promises for better async control
 */

// Run examples
if (require.main === module) {
  (async () => {
    setTimeoutExample();
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIntervalExample();
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setImmediateExample();
    await new Promise(resolve => setTimeout(resolve, 100));
    
    nextTickExample();
    await new Promise(resolve => setTimeout(resolve, 100));
    
    comparisonExample();
    await new Promise(resolve => setTimeout(resolve, 100));
    
    recursiveTimers();
    await new Promise(resolve => setTimeout(resolve, 600));
    
    await timerPromises();
    
    timingAccuracy();
    await new Promise(resolve => setTimeout(resolve, 200));
    
    immediateExecution();
  })();
}
