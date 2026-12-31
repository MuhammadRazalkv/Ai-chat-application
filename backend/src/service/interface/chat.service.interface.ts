import { Stream } from 'groq-sdk/lib/streaming';
import { ChatCompletionChunk } from 'groq-sdk/resources/chat/completions';

export default interface IChatService {
  processChatMessage: (
    message: string,
  ) => Promise<{ stream: Stream<ChatCompletionChunk>; model: string }>;
}
