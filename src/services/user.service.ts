/**
 * LAYERED ARCHITECTURE EXAMPLE - SERVICE LAYER
 * 
 * Services contain business logic
 * They orchestrate operations and call repositories
 */

import { UserRepository } from '../repositories/user.repository';
import { AppError } from '../middleware/error-handler';
import { User } from '../models/user.model';

export class UserService {
  constructor(private userRepository: UserRepository) {}

  async getUserById(id: number): Promise<User | null> {
    const user = await this.userRepository.findById(id);
    return user;
  }

  async createUser(userData: Partial<User>): Promise<User> {
    // Business logic: Validate user data
    if (!userData.email || !userData.name) {
      throw new AppError(400, 'Email and name are required');
    }

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new AppError(409, 'User with this email already exists');
    }

    // Create user
    const user = await this.userRepository.create(userData);
    
    // Additional business logic (e.g., send welcome email)
    // await this.emailService.sendWelcomeEmail(user.email);
    
    return user;
  }

  async updateUser(id: number, userData: Partial<User>): Promise<User> {
    const user = await this.userRepository.findById(id);
    
    if (!user) {
      throw new AppError(404, 'User not found');
    }

    // Business logic: Validate updates
    if (userData.email && userData.email !== user.email) {
      const existingUser = await this.userRepository.findByEmail(userData.email);
      if (existingUser) {
        throw new AppError(409, 'Email already in use');
      }
    }

    const updatedUser = await this.userRepository.update(id, userData);
    return updatedUser;
  }

  async deleteUser(id: number): Promise<void> {
    const user = await this.userRepository.findById(id);
    
    if (!user) {
      throw new AppError(404, 'User not found');
    }

    await this.userRepository.delete(id);
  }

  async getAllUsers(): Promise<User[]> {
    return await this.userRepository.findAll();
  }
}
