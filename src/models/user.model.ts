/**
 * LAYERED ARCHITECTURE EXAMPLE - MODEL LAYER
 * 
 * Models define data structures
 */

export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserDTO {
  name: string;
  email: string;
}

export interface UpdateUserDTO {
  name?: string;
  email?: string;
}
