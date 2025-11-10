/**
 * CHILD PROCESSES EXAMPLE
 * 
 * Demonstrates different ways to spawn child processes in Node.js
 * - spawn: Stream-based, for long-running processes
 * - exec: Buffer-based, for short commands
 * - execFile: Execute files directly
 * - fork: Special case for Node.js processes
 */

import { spawn, exec, execFile, fork } from 'child_process';
import { promisify } from 'util';
import path from 'path';

const execAsync = promisify(exec);

console.log('🔄 Child Processes Examples\n');

// 1. SPAWN - Stream-based (best for large output)
export function spawnExample() {
  console.log('1️⃣ spawn() - Stream-based process\n');

  const ls = spawn('node', ['--version']);

  ls.stdout.on('data', (data) => {
    console.log(`   stdout: ${data}`);
  });

  ls.stderr.on('data', (data) => {
    console.error(`   stderr: ${data}`);
  });

  ls.on('close', (code) => {
    console.log(`   Process exited with code ${code}\n`);
  });
}

// 2. EXEC - Buffer-based (best for small output)
export async function execExample() {
  console.log('2️⃣ exec() - Buffer-based command\n');

  try {
    const { stdout, stderr } = await execAsync('node --version');
    console.log(`   Output: ${stdout}`);
    
    if (stderr) {
      console.error(`   Error: ${stderr}`);
    }
  } catch (error: any) {
    console.error(`   Execution error: ${error.message}`);
  }
  console.log();
}

// 3. EXEC FILE - Execute binary directly
export function execFileExample() {
  console.log('3️⃣ execFile() - Execute file directly\n');

  execFile('node', ['--version'], (error, stdout, stderr) => {
    if (error) {
      console.error(`   Error: ${error.message}`);
      return;
    }
    console.log(`   Output: ${stdout}`);
    console.log();
  });
}

// 4. FORK - Special for Node.js processes
export function forkExample() {
  console.log('4️⃣ fork() - Node.js child process\n');

  // Create a simple worker script content
  const workerCode = `
    process.on('message', (msg) => {
      console.log('   Worker received:', msg);
      process.send({ result: msg.data * 2 });
    });
  `;

  // In real scenario, you'd fork an actual file
  console.log('   Forking child process...');
  console.log('   (In production, fork a separate .js file)');
  console.log();
}

// 5. PROCESS COMMUNICATION
export function processCommunication() {
  console.log('5️⃣ Process Communication Example\n');

  const child = spawn('node', ['-e', `
    process.stdin.on('data', (data) => {
      const input = data.toString().trim();
      console.log('Child received: ' + input);
      process.stdout.write('Processed: ' + input.toUpperCase() + '\\n');
    });
  `]);

  child.stdout.on('data', (data) => {
    console.log(`   Parent received: ${data}`);
  });

  // Send data to child
  child.stdin.write('hello world\n');
  
  setTimeout(() => {
    child.stdin.end();
  }, 100);

  child.on('close', () => {
    console.log('   Communication complete\n');
  });
}

// 6. HANDLING ERRORS
export function errorHandling() {
  console.log('6️⃣ Error Handling\n');

  const child = spawn('nonexistent-command');

  child.on('error', (error) => {
    console.error(`   Failed to start process: ${error.message}`);
  });

  child.on('close', (code, signal) => {
    if (code !== 0) {
      console.log(`   Process failed with code ${code}`);
    }
    if (signal) {
      console.log(`   Process killed with signal ${signal}`);
    }
    console.log();
  });
}

/**
 * WHEN TO USE EACH METHOD:
 * 
 * spawn():
 * - Large output (streaming)
 * - Long-running processes
 * - Real-time output needed
 * 
 * exec():
 * - Small output
 * - Shell commands
 * - Quick operations
 * 
 * execFile():
 * - Execute binaries
 * - No shell needed
 * - Better security
 * 
 * fork():
 * - Node.js scripts only
 * - IPC communication needed
 * - Separate V8 instance
 */

// Run examples
if (require.main === module) {
  (async () => {
    spawnExample();
    await new Promise(resolve => setTimeout(resolve, 500));
    
    await execExample();
    await new Promise(resolve => setTimeout(resolve, 500));
    
    execFileExample();
    await new Promise(resolve => setTimeout(resolve, 500));
    
    forkExample();
    await new Promise(resolve => setTimeout(resolve, 500));
    
    processCommunication();
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    errorHandling();
  })();
}
