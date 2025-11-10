/**
 * FILE SYSTEM OPERATIONS
 * 
 * Comprehensive guide to fs module
 */

import fs from 'fs';
import fsPromises from 'fs/promises';
import path from 'path';

console.log('📁 File System Examples\n');

const testDir = path.join(__dirname, 'test-files');
const testFile = path.join(testDir, 'test.txt');

// 1. SYNCHRONOUS vs ASYNCHRONOUS
export function syncVsAsync() {
  console.log('1️⃣ Synchronous vs Asynchronous\n');

  // Synchronous (blocks)
  try {
    const data = fs.readFileSync(__filename, 'utf8');
    console.log('   Sync read: Success');
  } catch (error) {
    console.error('   Sync error:', error);
  }

  // Asynchronous (non-blocking)
  fs.readFile(__filename, 'utf8', (err, data) => {
    if (err) {
      console.error('   Async error:', err);
    } else {
      console.log('   Async read: Success');
    }
  });

  console.log('   This runs before async callback\n');
}

// 2. PROMISES API
export async function promisesAPI() {
  console.log('2️⃣ Promises API\n');

  try {
    const data = await fsPromises.readFile(__filename, 'utf8');
    console.log('   Promise read: Success');
    console.log(`   File size: ${data.length} bytes\n`);
  } catch (error) {
    console.error('   Promise error:', error);
  }
}

// 3. FILE OPERATIONS
export async function fileOperations() {
  console.log('3️⃣ File Operations\n');

  try {
    // Create directory
    await fsPromises.mkdir(testDir, { recursive: true });
    console.log('   ✅ Directory created');

    // Write file
    await fsPromises.writeFile(testFile, 'Hello World');
    console.log('   ✅ File written');

    // Read file
    const content = await fsPromises.readFile(testFile, 'utf8');
    console.log(`   ✅ File read: "${content}"`);

    // Append to file
    await fsPromises.appendFile(testFile, '\nNew line');
    console.log('   ✅ Content appended');

    // Check if exists
    const exists = fs.existsSync(testFile);
    console.log(`   ✅ File exists: ${exists}`);

    // Get file stats
    const stats = await fsPromises.stat(testFile);
    console.log(`   ✅ File size: ${stats.size} bytes`);

    // Delete file
    await fsPromises.unlink(testFile);
    console.log('   ✅ File deleted');

    // Remove directory
    await fsPromises.rmdir(testDir);
    console.log('   ✅ Directory removed\n');
  } catch (error: any) {
    console.error('   Error:', error.message);
  }
}

/**
 * BEST PRACTICES:
 * 
 * 1. Use async methods (don't block event loop)
 * 2. Use promises API for cleaner code
 * 3. Always handle errors
 * 4. Use streams for large files
 * 5. Close file descriptors
 */

// Run examples
if (require.main === module) {
  (async () => {
    syncVsAsync();
    await new Promise(resolve => setTimeout(resolve, 500));
    await promisesAPI();
    await fileOperations();
  })();
}
