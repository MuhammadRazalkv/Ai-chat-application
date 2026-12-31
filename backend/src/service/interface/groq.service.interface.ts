import { Stream } from 'groq-sdk/lib/streaming';
import { ChatCompletionChunk } from 'groq-sdk/resources/chat/completions';

export default interface IGroqService {
  generateResponse: (message: string, model: string, previousSummary: string) => Promise<Stream<ChatCompletionChunk>>;
}
