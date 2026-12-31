import { Stream } from 'groq-sdk/lib/streaming';
import { ChatCompletionChunk } from 'groq-sdk/resources/chat/completions';

export default interface IChatService {
  processChatMessage: (
    message: string,
    userId: string,
    conversationId?: string,
  ) => Promise<{
    stream: Stream<ChatCompletionChunk>;
    model: string;
    conversationId: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
  }>;
  saveCompletedChat: (
    conversationId: string,
    message: string,
    answer: string,
    summary: string,
    model: string,
  ) => Promise<void>;
}
