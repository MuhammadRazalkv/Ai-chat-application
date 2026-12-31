import { Request, Response, NextFunction } from 'express';
import AuthService from '../service/auth.service';
import IAuthController from './interface/auth.controller.interface';

class AuthController implements IAuthController {
  private _authService: AuthService;

  constructor() {
    this._authService = new AuthService();
  }

  createAnonymousToken = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const result = this._authService.generateAnonymousToken();

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };
}

export default AuthController;