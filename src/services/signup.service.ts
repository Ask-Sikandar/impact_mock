import bcrypt from 'bcryptjs';
import { __setMockUser } from './login.service';

export async function signupUser(
  email: string,
  password: string
): Promise<{ message: string }> {
  const passwordHash = await bcrypt.hash(password, 10);
  __setMockUser(email, passwordHash);
  return { message: 'user created' };
}


