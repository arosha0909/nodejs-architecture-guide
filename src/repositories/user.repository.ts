/**
 * LAYERED ARCHITECTURE EXAMPLE - REPOSITORY LAYER
 * 
 * Repositories handle data access
 * They abstract database operations
 */

import { User } from '../models/user.model';

export class UserRepository {
  // In-memory storage for demonstration
  // In production, this would interact with a real database
  private users: Map<number, User> = new Map();
  private currentId = 1;

  async findById(id: number): Promise<User | null> {
    const user = this.users.get(id);
    return user || null;
  }

  async findByEmail(email: string): Promise<User | null> {
    for (const user of this.users.values()) {
      if (user.email === email) {
        return user;
      }
    }
    return null;
  }

  async findAll(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async create(userData: Partial<User>): Promise<User> {
    const user: User = {
      id: this.currentId++,
      name: userData.name!,
      email: userData.email!,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.users.set(user.id, user);
    return user;
  }

  async update(id: number, userData: Partial<User>): Promise<User> {
    const user = this.users.get(id);
    
    if (!user) {
      throw new Error('User not found');
    }

    const updatedUser: User = {
      ...user,
      ...userData,
      id: user.id, // Ensure ID doesn't change
      updatedAt: new Date(),
    };

    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async delete(id: number): Promise<void> {
    this.users.delete(id);
  }
}
