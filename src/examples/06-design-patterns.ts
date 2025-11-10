/**
 * DESIGN PATTERNS IN NODE.JS
 * 
 * Common design patterns for building scalable Node.js applications
 */

console.log('🎨 Design Patterns Examples\n');

// 1. SINGLETON PATTERN
export class DatabaseConnection {
  private static instance: DatabaseConnection;
  private connected = false;

  private constructor() {
    // Private constructor prevents direct instantiation
  }

  static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  connect() {
    if (!this.connected) {
      console.log('   🔌 Database connected');
      this.connected = true;
    }
  }

  query(sql: string) {
    return `Executing: ${sql}`;
  }
}

// 2. FACTORY PATTERN
interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string) {
    console.log(`[CONSOLE] ${message}`);
  }
}

class FileLogger implements Logger {
  log(message: string) {
    console.log(`[FILE] ${message}`);
  }
}

export class LoggerFactory {
  static createLogger(type: 'console' | 'file'): Logger {
    switch (type) {
      case 'console':
        return new ConsoleLogger();
      case 'file':
        return new FileLogger();
      default:
        throw new Error('Invalid logger type');
    }
  }
}

// 3. OBSERVER PATTERN (Event Emitter)
import { EventEmitter } from 'events';

export class OrderService extends EventEmitter {
  createOrder(orderId: string) {
    console.log(`   📦 Order ${orderId} created`);
    this.emit('orderCreated', { orderId, timestamp: Date.now() });
  }
}

// 4. DEPENDENCY INJECTION
export interface IUserRepository {
  findById(id: number): Promise<any>;
}

export class UserRepository implements IUserRepository {
  async findById(id: number) {
    return { id, name: `User ${id}` };
  }
}

export class UserService {
  constructor(private userRepository: IUserRepository) {}

  async getUser(id: number) {
    return await this.userRepository.findById(id);
  }
}

// 5. MIDDLEWARE PATTERN
type Middleware = (context: any, next: () => Promise<void>) => Promise<void>;

export class MiddlewareChain {
  private middlewares: Middleware[] = [];

  use(middleware: Middleware) {
    this.middlewares.push(middleware);
    return this;
  }

  async execute(context: any) {
    let index = 0;

    const next = async (): Promise<void> => {
      if (index < this.middlewares.length) {
        const middleware = this.middlewares[index++];
        await middleware(context, next);
      }
    };

    await next();
  }
}

// DEMONSTRATION
export async function demonstratePatterns() {
  console.log('1️⃣ Singleton Pattern');
  const db1 = DatabaseConnection.getInstance();
  const db2 = DatabaseConnection.getInstance();
  console.log(`   Same instance: ${db1 === db2}`);
  db1.connect();
  console.log();

  console.log('2️⃣ Factory Pattern');
  const consoleLogger = LoggerFactory.createLogger('console');
  const fileLogger = LoggerFactory.createLogger('file');
  consoleLogger.log('Hello from console');
  fileLogger.log('Hello from file');
  console.log();

  console.log('3️⃣ Observer Pattern');
  const orderService = new OrderService();
  
  orderService.on('orderCreated', (data) => {
    console.log(`   📧 Email sent for order ${data.orderId}`);
  });
  
  orderService.on('orderCreated', (data) => {
    console.log(`   📊 Analytics tracked for order ${data.orderId}`);
  });
  
  orderService.createOrder('ORD-001');
  console.log();

  console.log('4️⃣ Dependency Injection');
  const userRepo = new UserRepository();
  const userService = new UserService(userRepo);
  const user = await userService.getUser(1);
  console.log(`   👤 User fetched: ${user.name}`);
  console.log();

  console.log('5️⃣ Middleware Pattern');
  const chain = new MiddlewareChain();
  
  chain
    .use(async (ctx, next) => {
      console.log('   → Middleware 1: Before');
      await next();
      console.log('   ← Middleware 1: After');
    })
    .use(async (ctx, next) => {
      console.log('   → Middleware 2: Before');
      await next();
      console.log('   ← Middleware 2: After');
    })
    .use(async (ctx, next) => {
      console.log('   → Middleware 3: Handler');
      ctx.result = 'Done';
    });

  const context = {};
  await chain.execute(context);
  console.log();
}

// Run examples
if (require.main === module) {
  demonstratePatterns();
}
