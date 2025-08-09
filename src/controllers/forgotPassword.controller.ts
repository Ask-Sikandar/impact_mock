import { Request, Response } from 'express';
import { requestPasswordReset } from '../services/forgotPassword.service';

export async function forgotPasswordController(req: Request, res: Response): Promise<void> {
  try {
    const { email } = req.body as { email?: string };
    if (!email) {
      res.status(400).json({ error: 'email is required' });
      return;
    }
    const result = await requestPasswordReset(email);
    res.json(result);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Forgot password error:', error);
    res.status(400).json({ error: 'could not process request' });
  }
}


