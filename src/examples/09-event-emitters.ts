/**
 * EVENT EMITTERS EXAMPLE
 * 
 * EventEmitter is the foundation of Node.js event-driven architecture
 * Used extensively in Node.js core modules (streams, http, etc.)
 */

import { EventEmitter } from 'events';

console.log('📡 Event Emitters Examples\n');

// 1. BASIC EVENT EMITTER
class BasicEmitter extends EventEmitter {
  doSomething() {
    console.log('   Doing something...');
    this.emit('done', { status: 'success' });
  }
}

export function basicExample() {
  console.log('1️⃣ Basic Event Emitter\n');

  const emitter = new BasicEmitter();

  emitter.on('done', (data) => {
    console.log('   Event received:', data);
  });

  emitter.doSomething();
  console.log();
}

// 2. MULTIPLE LISTENERS
export function multipleListeners() {
  console.log('2️⃣ Multiple Listeners\n');

  const emitter = new EventEmitter();

  emitter.on('data', (data) => {
    console.log('   Listener 1:', data);
  });

  emitter.on('data', (data) => {
    console.log('   Listener 2:', data);
  });

  emitter.on('data', (data) => {
    console.log('   Listener 3:', data);
  });

  emitter.emit('data', 'Hello World');
  console.log();
}

// 3. ONCE - Single execution
export function onceExample() {
  console.log('3️⃣ Once - Single Execution\n');

  const emitter = new EventEmitter();

  emitter.once('login', (user) => {
    console.log(`   User logged in: ${user}`);
  });

  emitter.emit('login', 'John');
  emitter.emit('login', 'Jane'); // Won't trigger
  console.log('   (Second emit ignored)\n');
}

// 4. REMOVING LISTENERS
export function removeListeners() {
  console.log('4️⃣ Removing Listeners\n');

  const emitter = new EventEmitter();

  const callback = (data: string) => {
    console.log('   Received:', data);
  };

  emitter.on('message', callback);
  emitter.emit('message', 'First');

  emitter.off('message', callback);
  emitter.emit('message', 'Second'); // Won't trigger
  console.log('   (Listener removed)\n');
}

// 5. ERROR HANDLING
export function errorHandling() {
  console.log('5️⃣ Error Handling\n');

  const emitter = new EventEmitter();

  // Always handle 'error' events!
  emitter.on('error', (error) => {
    console.error('   Error caught:', error.message);
  });

  emitter.emit('error', new Error('Something went wrong'));
  console.log();
}

// 6. REAL-WORLD EXAMPLE - Order Processing
class OrderProcessor extends EventEmitter {
  processOrder(orderId: string) {
    console.log(`   Processing order ${orderId}...`);
    
    // Emit events at different stages
    this.emit('orderReceived', { orderId, timestamp: Date.now() });
    
    setTimeout(() => {
      this.emit('orderValidated', { orderId });
    }, 100);
    
    setTimeout(() => {
      this.emit('orderProcessed', { orderId, status: 'completed' });
    }, 200);
  }
}

export function realWorldExample() {
  console.log('6️⃣ Real-World Example - Order Processing\n');

  const processor = new OrderProcessor();

  processor.on('orderReceived', (data) => {
    console.log(`   📥 Order received: ${data.orderId}`);
  });

  processor.on('orderValidated', (data) => {
    console.log(`   ✅ Order validated: ${data.orderId}`);
  });

  processor.on('orderProcessed', (data) => {
    console.log(`   📦 Order processed: ${data.orderId} - ${data.status}`);
  });

  processor.processOrder('ORD-001');
  
  setTimeout(() => console.log(), 300);
}

// 7. PREPEND LISTENERS
export function prependExample() {
  console.log('7️⃣ Prepend Listeners\n');

  const emitter = new EventEmitter();

  emitter.on('event', () => console.log('   Second'));
  emitter.prependListener('event', () => console.log('   First'));
  emitter.on('event', () => console.log('   Third'));

  emitter.emit('event');
  console.log();
}

// 8. LISTENER COUNT
export function listenerCount() {
  console.log('8️⃣ Listener Count\n');

  const emitter = new EventEmitter();

  emitter.on('data', () => {});
  emitter.on('data', () => {});
  emitter.on('data', () => {});

  console.log(`   Listeners for 'data': ${emitter.listenerCount('data')}`);
  console.log(`   All event names: ${emitter.eventNames()}`);
  console.log();
}

// 9. MAX LISTENERS WARNING
export function maxListeners() {
  console.log('9️⃣ Max Listeners\n');

  const emitter = new EventEmitter();
  
  // Default is 10, increase if needed
  emitter.setMaxListeners(20);
  console.log(`   Max listeners set to: ${emitter.getMaxListeners()}`);
  console.log();
}

/**
 * BEST PRACTICES:
 * 
 * 1. Always handle 'error' events
 * 2. Remove listeners when done (prevent memory leaks)
 * 3. Use 'once' for one-time events
 * 4. Be careful with listener count
 * 5. Use meaningful event names
 * 6. Document your events
 * 7. Consider using TypeScript for type safety
 */

// Run examples
if (require.main === module) {
  (async () => {
    basicExample();
    await new Promise(resolve => setTimeout(resolve, 100));
    
    multipleListeners();
    await new Promise(resolve => setTimeout(resolve, 100));
    
    onceExample();
    await new Promise(resolve => setTimeout(resolve, 100));
    
    removeListeners();
    await new Promise(resolve => setTimeout(resolve, 100));
    
    errorHandling();
    await new Promise(resolve => setTimeout(resolve, 100));
    
    realWorldExample();
    await new Promise(resolve => setTimeout(resolve, 500));
    
    prependExample();
    await new Promise(resolve => setTimeout(resolve, 100));
    
    listenerCount();
    await new Promise(resolve => setTimeout(resolve, 100));
    
    maxListeners();
  })();
}
