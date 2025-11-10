/**
 * STREAMS EXAMPLES
 * 
 * Demonstrates different types of streams and their use cases
 * Streams are efficient for handling large amounts of data
 */

import fs from 'fs';
import { Transform, pipeline } from 'stream';
import { promisify } from 'util';
import { logger } from '../config/logger';

const pipelineAsync = promisify(pipeline);

console.log('🌊 Streams Examples\n');

// 1. READABLE STREAM - Reading large files efficiently
export function readableStreamExample() {
  console.log('1️⃣ Readable Stream Example');
  
  const readStream = fs.createReadStream(__filename, {
    encoding: 'utf8',
    highWaterMark: 16 * 1024, // 16KB chunks
  });

  let chunks = 0;
  
  readStream.on('data', (chunk) => {
    chunks++;
    console.log(`   Received chunk ${chunks}: ${chunk.length} bytes`);
  });

  readStream.on('end', () => {
    console.log(`   ✅ Stream ended. Total chunks: ${chunks}\n`);
  });

  readStream.on('error', (error) => {
    console.error('   ❌ Stream error:', error);
  });
}

// 2. WRITABLE STREAM - Writing data efficiently
export function writableStreamExample() {
  console.log('2️⃣ Writable Stream Example');
  
  const writeStream = fs.createWriteStream('output.txt');

  for (let i = 0; i < 100; i++) {
    const canContinue = writeStream.write(`Line ${i}\n`);
    
    if (!canContinue) {
      console.log('   ⚠️  Buffer full, waiting for drain...');
      writeStream.once('drain', () => {
        console.log('   ✅ Buffer drained, continuing...');
      });
    }
  }

  writeStream.end(() => {
    console.log('   ✅ Write stream finished\n');
  });
}

// 3. TRANSFORM STREAM - Modify data while streaming
export class UpperCaseTransform extends Transform {
  _transform(chunk: any, encoding: string, callback: Function) {
    this.push(chunk.toString().toUpperCase());
    callback();
  }
}

export async function transformStreamExample() {
  console.log('3️⃣ Transform Stream Example');
  
  const readStream = fs.createReadStream(__filename);
  const writeStream = fs.createWriteStream('output-uppercase.txt');
  const transformStream = new UpperCaseTransform();

  try {
    await pipelineAsync(
      readStream,
      transformStream,
      writeStream
    );
    console.log('   ✅ Transform complete\n');
  } catch (error) {
    console.error('   ❌ Pipeline error:', error);
  }
}

// 4. BACKPRESSURE HANDLING
export function backpressureExample() {
  console.log('4️⃣ Backpressure Handling Example');
  
  const readStream = fs.createReadStream('large-file.txt');
  const writeStream = fs.createWriteStream('output-large.txt');

  readStream.on('data', (chunk) => {
    const canContinue = writeStream.write(chunk);
    
    if (!canContinue) {
      console.log('   ⚠️  Backpressure detected, pausing read stream');
      readStream.pause();
      
      writeStream.once('drain', () => {
        console.log('   ✅ Drain event, resuming read stream');
        readStream.resume();
      });
    }
  });

  readStream.on('end', () => {
    writeStream.end();
    console.log('   ✅ Backpressure example complete\n');
  });
}

// 5. PIPING STREAMS (Recommended approach)
export function pipingExample() {
  console.log('5️⃣ Piping Streams Example');
  
  const readStream = fs.createReadStream(__filename);
  const writeStream = fs.createWriteStream('output-piped.txt');

  // Pipe automatically handles backpressure
  readStream
    .pipe(writeStream)
    .on('finish', () => {
      console.log('   ✅ Piping complete\n');
    });
}

/**
 * BENEFITS OF STREAMS:
 * 
 * 1. Memory Efficiency: Process data in chunks
 * 2. Time Efficiency: Start processing before all data arrives
 * 3. Composability: Chain multiple operations
 * 4. Backpressure: Automatic flow control
 * 
 * USE CASES:
 * - File processing
 * - HTTP requests/responses
 * - Database queries
 * - Video/audio streaming
 * - Data compression
 */

// Run examples
if (require.main === module) {
  readableStreamExample();
  setTimeout(() => writableStreamExample(), 1000);
  setTimeout(() => transformStreamExample(), 2000);
  setTimeout(() => pipingExample(), 3000);
}
