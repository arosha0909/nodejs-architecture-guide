/**
 * MODULE SYSTEM IN NODE.JS
 * 
 * CommonJS vs ES Modules
 */

console.log('📦 Module System Examples\n');

// 1. COMMONJS (require/module.exports)
export function commonJSExample() {
  console.log('1️⃣ CommonJS\n');
  console.log('   // math.js');
  console.log('   module.exports = {');
  console.log('     add: (a, b) => a + b,');
  console.log('     subtract: (a, b) => a - b');
  console.log('   };');
  console.log();
  console.log('   // app.js');
  console.log('   const math = require("./math");');
  console.log('   console.log(math.add(2, 3));');
  console.log();
}

// 2. ES MODULES (import/export)
export function esModulesExample() {
  console.log('2️⃣ ES Modules\n');
  console.log('   // math.mjs');
  console.log('   export const add = (a, b) => a + b;');
  console.log('   export const subtract = (a, b) => a - b;');
  console.log();
  console.log('   // app.mjs');
  console.log('   import { add, subtract } from "./math.mjs";');
  console.log('   console.log(add(2, 3));');
  console.log();
}

// 3. MODULE CACHING
export function moduleCaching() {
  console.log('3️⃣ Module Caching\n');
  console.log('   Modules are cached after first load');
  console.log('   require.cache contains all loaded modules');
  console.log('   Same instance returned on subsequent requires');
  console.log();
}

// Run examples
if (require.main === module) {
  commonJSExample();
  esModulesExample();
  moduleCaching();
}
