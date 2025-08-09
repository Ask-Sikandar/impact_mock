import { Router } from 'express';
import { loginController } from '../controllers/login.controller';
import { signupController } from '../controllers/signup.controller';
import { forgotPasswordController } from '../controllers/forgotPassword.controller';

const router = Router();

router.post('/login', loginController);
router.post('/signup', signupController);
router.post('/forgot-password', forgotPasswordController);

export default router;


