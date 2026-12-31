import { Router } from 'express';
import AuthController from '../controller/auth.controller';


const authRouter = Router();
const authController = new AuthController();

authRouter.post('/anonymous', authController.createAnonymousToken);

export default authRouter;