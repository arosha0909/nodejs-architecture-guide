/**
 * BUFFERS IN NODE.JS
 * 
 * Buffers are used to handle binary data in Node.js
 * Essential for file I/O, network operations, and data manipulation
 */

console.log('📦 Buffers in Node.js\n');

// 1. CREATING BUFFERS
export function creatingBuffers() {
  console.log('1️⃣ Creating Buffers\n');

  // From string
  const buf1 = Buffer.from('Hello World');
  console.log('   From string:', buf1);
  console.log('   Length:', buf1.length);

  // Allocate with size
  const buf2 = Buffer.alloc(10); // Filled with zeros
  console.log('   Allocated (safe):', buf2);

  // Allocate unsafe (faster, but uninitialized)
  const buf3 = Buffer.allocUnsafe(10);
  console.log('   Allocated (unsafe):', buf3);

  // From array
  const buf4 = Buffer.from([72, 101, 108, 108, 111]);
  console.log('   From array:', buf4.toString());
  console.log();
}

// 2. READING AND WRITING
export function readingWriting() {
  console.log('2️⃣ Reading and Writing\n');

  const buf = Buffer.alloc(10);

  // Write string
  buf.write('Hello');
  console.log('   After write:', buf.toString());

  // Write at offset
  buf.write('World', 5);
  console.log('   With offset:', buf.toString());

  // Read individual bytes
  console.log('   First byte:', buf[0]); // 72 = 'H'
  console.log('   As char:', String.fromCharCode(buf[0]));
  console.log();
}

// 3. BUFFER ENCODING
export function bufferEncoding() {
  console.log('3️⃣ Buffer Encoding\n');

  const text = 'Hello World';

  // Different encodings
  const utf8 = Buffer.from(text, 'utf8');
  const base64 = Buffer.from(text, 'utf8').toString('base64');
  const hex = Buffer.from(text, 'utf8').toString('hex');

  console.log('   UTF-8:', utf8);
  console.log('   Base64:', base64);
  console.log('   Hex:', hex);

  // Decode back
  console.log('   Decoded:', Buffer.from(base64, 'base64').toString('utf8'));
  console.log();
}

// 4. BUFFER OPERATIONS
export function bufferOperations() {
  console.log('4️⃣ Buffer Operations\n');

  const buf1 = Buffer.from('Hello');
  const buf2 = Buffer.from('World');

  // Concatenate
  const combined = Buffer.concat([buf1, Buffer.from(' '), buf2]);
  console.log('   Concatenated:', combined.toString());

  // Compare
  const buf3 = Buffer.from('Hello');
  console.log('   Compare (same):', buf1.compare(buf3)); // 0
  console.log('   Compare (different):', buf1.compare(buf2)); // -1 or 1

  // Copy
  const target = Buffer.alloc(5);
  buf1.copy(target);
  console.log('   Copied:', target.toString());

  // Slice
  const slice = combined.slice(0, 5);
  console.log('   Sliced:', slice.toString());
  console.log();
}

// 5. BINARY DATA
export function binaryData() {
  console.log('5️⃣ Binary Data\n');

  const buf = Buffer.alloc(8);

  // Write numbers
  buf.writeInt8(127, 0);        // 1 byte
  buf.writeInt16BE(32767, 1);   // 2 bytes, Big Endian
  buf.writeInt32LE(123456, 3);  // 4 bytes, Little Endian

  console.log('   Buffer:', buf);
  console.log('   Int8:', buf.readInt8(0));
  console.log('   Int16BE:', buf.readInt16BE(1));
  console.log('   Int32LE:', buf.readInt32LE(3));
  console.log();
}

// 6. BUFFER POOLING
export function bufferPooling() {
  console.log('6️⃣ Buffer Pooling\n');

  // Small buffers share a pool
  const small1 = Buffer.allocUnsafe(100);
  const small2 = Buffer.allocUnsafe(100);

  console.log('   Small buffers use pooling for efficiency');
  console.log('   Pool size:', Buffer.poolSize);
  console.log();
}

// 7. PRACTICAL EXAMPLE - File Header
export function fileHeader() {
  console.log('7️⃣ Practical Example - File Header\n');

  // Create a simple file header
  const header = Buffer.alloc(16);
  
  // Magic number (4 bytes)
  header.write('FILE', 0);
  
  // Version (2 bytes)
  header.writeUInt16BE(1, 4);
  
  // File size (4 bytes)
  header.writeUInt32BE(1024, 6);
  
  // Timestamp (8 bytes)
  header.writeBigUInt64BE(BigInt(Date.now()), 8);

  console.log('   Header:', header);
  console.log('   Magic:', header.toString('utf8', 0, 4));
  console.log('   Version:', header.readUInt16BE(4));
  console.log('   Size:', header.readUInt32BE(6));
  console.log('   Timestamp:', header.readBigUInt64BE(8).toString());
  console.log();
}

// 8. BUFFER TO JSON
export function bufferToJSON() {
  console.log('8️⃣ Buffer to JSON\n');

  const buf = Buffer.from('Hello');
  const json = JSON.stringify(buf);
  
  console.log('   JSON:', json);
  
  const parsed = JSON.parse(json);
  const restored = Buffer.from(parsed.data);
  
  console.log('   Restored:', restored.toString());
  console.log();
}

// 9. MEMORY EFFICIENCY
export function memoryEfficiency() {
  console.log('9️⃣ Memory Efficiency\n');

  // ❌ Bad: Creating many small buffers
  const badBuffers = [];
  for (let i = 0; i < 1000; i++) {
    badBuffers.push(Buffer.alloc(100));
  }
  console.log('   Created 1000 separate buffers (inefficient)');

  // ✅ Good: Use a single large buffer
  const goodBuffer = Buffer.alloc(100000);
  console.log('   Created 1 large buffer (efficient)');
  console.log('   Use slices to work with portions');
  console.log();
}

/**
 * BUFFER BEST PRACTICES:
 * 
 * 1. Use Buffer.alloc() for safety (zeros memory)
 * 2. Use Buffer.allocUnsafe() only when performance critical
 * 3. Always specify encoding when converting to/from strings
 * 4. Be aware of endianness (BE vs LE)
 * 5. Use Buffer.concat() instead of manual concatenation
 * 6. Consider using TypedArrays for numeric data
 * 7. Reuse buffers when possible
 * 8. Be careful with buffer size limits
 * 
 * COMMON USE CASES:
 * 
 * - File I/O operations
 * - Network protocols
 * - Image/video processing
 * - Cryptography
 * - Data serialization
 * - Binary file formats
 */

// Run examples
if (require.main === module) {
  creatingBuffers();
  readingWriting();
  bufferEncoding();
  bufferOperations();
  binaryData();
  bufferPooling();
  fileHeader();
  bufferToJSON();
  memoryEfficiency();
}
