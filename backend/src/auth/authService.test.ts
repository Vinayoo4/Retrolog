import { describe, it, expect } from 'vitest';
import { hashPassword, verifyPassword, generateToken, verifyToken } from './authService';

describe('Auth Service', () => {
  it('should hash and verify passwords correctly', async () => {
    const password = 'mySecretPassword123!';
    const hash = await hashPassword(password);

    expect(hash).not.toBe(password);

    const isValid = await verifyPassword(password, hash);
    expect(isValid).toBe(true);

    const isInvalid = await verifyPassword('wrongpassword', hash);
    expect(isInvalid).toBe(false);
  });

  it('should generate and verify JWT tokens correctly', () => {
    const user = {
      id: 'user123',
      username: 'test',
      passwordHash: 'hash',
      role: 'developer' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const token = generateToken(user);
    expect(typeof token).toBe('string');

    const decoded = verifyToken(token);
    expect(decoded.id).toBe(user.id);
    expect(decoded.role).toBe(user.role);
  });
});
