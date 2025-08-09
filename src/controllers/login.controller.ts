import { Request, Response } from 'express';
import { loginUser } from '../services/login.service';

export async function loginController(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    if (!email || !password) {
      res.status(400).json({ error: 'email and password are required' });
      return;
    }
    const result = await loginUser(email, password);
    res.json(result);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Login error:', error);
    res.status(401).json({ error: 'invalid credentials' });
  }
}


