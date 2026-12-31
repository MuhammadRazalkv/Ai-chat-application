import { NextFunction, Request, Response } from 'express';
export default interface IChatController {
  createChatCompletion: (req: Request, res: Response, next: NextFunction) => Promise<void>;
  getConversationMessages: (req: Request, res: Response, next: NextFunction) => Promise<void>;
  getUserConversations: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
