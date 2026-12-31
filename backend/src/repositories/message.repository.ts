import Message from '../models/message.model';
import { Types } from 'mongoose';

interface IMessageInput {
  conversationId: Types.ObjectId;
  role: 'user' | 'assistant';
  content: string;
  modelName?: string;
}

class MessageRepository {
  createMany = async (messages: IMessageInput[]) => {
    return await Message.insertMany(messages);
  };

  findByConversationId = async (conversationId: string) => {
    return await Message.find({ conversationId }).sort({
      createdAt: 1,
    });
  };
}

export default MessageRepository;