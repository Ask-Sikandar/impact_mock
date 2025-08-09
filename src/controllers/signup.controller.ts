import { Request, Response } from 'express';
import { signupUser } from '../services/signup.service';

export async function signupController(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    if (!email || !password) {
      res.status(400).json({ error: 'email and password are required' });
      return;
    }
    const result = await signupUser(email, password);
    res.status(201).json(result);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Signup error:', error);
    res.status(400).json({ error: 'could not create user' });
  }
}


