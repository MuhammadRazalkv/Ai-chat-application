import groq from '../config/groq';
import { RESPONSE_INSTRUCTIONS } from '../constants/ai.constants';
import IGroqService from './interface/groq.service.interface';

class GroqService implements IGroqService {
  constructor() {}

  generateResponse = async (message: string, model: string, previousSummary: string) => {
    const stream = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: RESPONSE_INSTRUCTIONS,
        },
        {
          role: 'user',
          content: `
          Previous conversation summary:
          ${previousSummary || 'This is the beginning of the conversation.'}

          Latest user message:
          ${message}
        `,
        },
      ],
      model,
      stream: true,
    });

    return stream;
  };
}

export default GroqService;
