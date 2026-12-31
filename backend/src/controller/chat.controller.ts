import { Request, Response, NextFunction } from 'express';
import IChatService from '../service/interface/chat.service.interface';
import IChatController from './interface/chat.controller.interface';
import ResponseParser from '../utils/response.parser';
import ConversationService from '../service/conversation.service';

export default class ChatController implements IChatController {
  constructor(
    private _chatService: IChatService,
    private _conversationService: ConversationService,
  ) {}

  createChatCompletion = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { message, conversationId } = req.body;
      console.log('req', req.body);
      const userId = req.user?.userId;

      if (!userId) {
        res.status(401).json({
          success: false,
          message: 'Authentication required',
        });
        return;
      }

      // 1. Prepare the conversation and start Groq generation
      const {
        stream,
        model,
        conversationId: activeConversationId,
        title
      } = await this._chatService.processChatMessage(userId, message, conversationId);

      // 2. Configure SSE headers
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');

      res.flushHeaders();

      // 3. Send metadata
      res.write(
        `event: metadata\ndata: ${JSON.stringify({
          model,
          title: title,
          conversationId: activeConversationId,
        })}\n\n`,
      );

      const parser = new ResponseParser();

      // 4. Stream and parse Groq response
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content ?? '';

        if (!content) continue;

        const answerChunk = parser.processChunk(content);

        if (answerChunk) {
          res.write(`data: ${JSON.stringify({ content: answerChunk })}\n\n`);
        }
      }

      // 5. Extract the completed answer and summary
      const { answer, summary } = parser.getResult();

      if (!answer || !summary) {
        throw new Error('Incomplete AI response');
      }

      // 6. Persist messages and updated summary
      await this._chatService.saveCompletedChat(
        activeConversationId,
        message,
        answer,
        summary,
        model,
      );

      // 7. Notify frontend that everything completed successfully
      res.write('data: [DONE]\n\n');
      res.end();
    } catch (error) {
      if (res.headersSent) {
        res.write(
          `event: error\ndata: ${JSON.stringify({
            message: 'Failed to generate response',
          })}\n\n`,
        );
        res.end();
        return;
      }

      next(error);
    }
  };

  getConversationMessages = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.user?.userId;
      const { conversationId } = req.params;

      if (typeof conversationId !== 'string') {
        res.status(400).json({
          success: false,
          message: 'Invalid conversation ID',
        });
        return;
      }
      if (!userId) {
        res.status(401).json({
          success: false,
          message: 'Authentication required',
        });
        return;
      }

      const messages = await this._conversationService.getConversationMessages(
        conversationId,
        userId,
      );

      res.status(200).json({
        success: true,
        data: messages,
      });
    } catch (error) {
      next(error);
    }
  };

  getUserConversations = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.user?.userId;

      if (!userId) {
        res.status(401).json({
          success: false,
          message: 'Authentication required',
        });
        return;
      }

      const conversations = await this._conversationService.getUserConversations(userId);

      res.status(200).json({
        success: true,
        data: conversations,
      });
    } catch (error) {
      next(error);
    }
  };
}
