import { NextFunction, Request, Response } from 'express';
export default interface IAuthController {
  createAnonymousToken: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
