import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

// In-memory mock user store
const users: Record<string, { email: string; passwordHash: string }> = {};

export async function loginUser(email: string, password: string): Promise<{ token: string }> {
  const user = users[email.toLowerCase()];
  if (!user) {
    throw new Error('User not found');
  }
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    throw new Error('Bad credentials');
  }
  const token = jwt.sign({ sub: user.email }, JWT_SECRET, { expiresIn: '1h' });
  return { token };
}

// Helper for other services in this mock module
export function __setMockUser(email: string, passwordHash: string): void {
  users[email.toLowerCase()] = { email, passwordHash };
}


