import { Request, Response, NextFunction } from 'express';
import IChatService from '../service/interface/chat.service.interface';
import IChatController from './interface/chat.controller.interface';
import ResponseParser from '../utils/response.parser';

export default class ChatController implements IChatController {
  constructor(private _chatService: IChatService) {}

  createChatCompletion = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const message = req.body.message!;
      const { stream, model } = await this._chatService.processChatMessage(message);

      // Tell the browser that this is an SSE response
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');

      res.flushHeaders();

      res.write(`event: metadata\ndata: ${JSON.stringify({ model })}\n\n`);

      const parser = new ResponseParser();

      // Read Groq's stream and forward each chunk
      // for await (const chunk of stream) {
      //   const content = chunk.choices[0]?.delta?.content ?? '';

      //   if (content) {
      //     res.write(`data: ${JSON.stringify({ content })}\n\n`);
      //   }
      // }
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content ?? '';

        if (!content) continue;

        const answer = parser.processChunk(content);

        if (answer) {
          res.write(`data: ${JSON.stringify({ content: answer })}\n\n`);
        }
      }

      // Tell the frontend that generation is complete
      res.write('data: [DONE]\n\n');

      // retrieve the answer and summary
      const { answer, summary } = parser.getResult();
      console.log('Conversation summary:', summary);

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
}
