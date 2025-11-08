import { users } from '../data/users.js';
import type { IUser } from '../types/users.js';

export class User {
  static findAll(): Promise<IUser[]> {
    return new Promise(resolve => {
      resolve(users);
    });
  }

  static create(user: IUser): Promise<IUser> {
    return new Promise(resolve => {
      users.push(user);
      resolve(user);
    });
  }

  static findById(id: string): Promise<IUser | undefined> {
    return new Promise(resolve => {
      const user = users.find(user => user.id === id);
      resolve(user);
    });
  }
}
