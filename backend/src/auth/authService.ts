import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { usersStorage } from '../storage';
import { generateId, getCurrentTimestamp } from '../../../shared/utils';
import type { User } from '../../../shared/types';

const JWT_SECRET = process.env.JWT_SECRET || 'saltedhash_super_secret_key_change_in_prod';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const generateToken = (user: User): string => {
  return jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
};

export const verifyToken = (token: string): any => {
  return jwt.verify(token, JWT_SECRET);
};

export const createUser = async (username: string, passwordHash: string, role: 'admin' | 'developer' = 'developer'): Promise<User> => {
  const users = await usersStorage.read();

  if (users.some(u => u.username === username)) {
    throw new Error('Username already exists');
  }

  const newUser: User = {
    id: generateId(),
    username,
    passwordHash,
    role,
    createdAt: getCurrentTimestamp(),
    updatedAt: getCurrentTimestamp(),
  };

  users.push(newUser);
  await usersStorage.write(users);

  return newUser;
};

export const findUserByUsername = async (username: string): Promise<User | undefined> => {
  const users = await usersStorage.read();
  return users.find(u => u.username === username);
};

export const findUserById = async (id: string): Promise<User | undefined> => {
  const users = await usersStorage.read();
  return users.find(u => u.id === id);
};
