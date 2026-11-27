import { Router } from 'express';
import { AuthController } from '../controllers/auth_controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validateLoginPayload } from '../middlewares/validateAuth.middleware';

const authRoutes = Router();

authRoutes.post('/login', validateLoginPayload, AuthController.login);
authRoutes.get('/me', authenticate, AuthController.me);

export default authRoutes;