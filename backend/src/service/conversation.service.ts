import mongoose from 'mongoose';
import ConversationRepository from '../repositories/conversation.repository';
import AppError from '../utils/app.error';
import MessageRepository from '../repositories/message.repository';

class ConversationService {
  constructor(
    private _conversationRepo: ConversationRepository,
    private _messageRepo: MessageRepository,
  ) {}

  getOrCreateConversation = async (userId: string, conversationId?: string, message?: string) => {
    // Existing conversation
    if (conversationId) {
      if (!mongoose.Types.ObjectId.isValid(conversationId)) {
        throw new AppError('Invalid conversation ID', 400);
      }

      const conversation = await this._conversationRepo.findByIdAndUserId(conversationId, userId);

      if (!conversation) {
        throw new AppError('Conversation not found', 404);
      }

      return conversation;
    }
    const title = this.generateTitle(message || "new message")
    // New conversation
    return await this._conversationRepo.create(userId,title);
  };

  updateSummary = async (conversationId: string, summary: string) => {
    return await this._conversationRepo.updateSummary(conversationId, summary);
  };

  getUserConversations = async (userId: string) => {
    return await this._conversationRepo.findAllByUserId(userId);
  };

  getConversationMessages = async (conversationId: string, userId: string) => {
    const conversation = await this._conversationRepo.findByIdAndUserId(conversationId, userId);

    if (!conversation) {
      throw new AppError('Conversation not found', 404);
    }

    return await this._messageRepo.findByConversationId(conversationId);
  };

  private generateTitle = (message: string): string => {
    const cleanedMessage = message.trim().replace(/\s+/g, ' ');

    if (cleanedMessage.length <= 50) {
      return cleanedMessage;
    }

    return `${cleanedMessage.slice(0, 47)}...`;
  };
}

export default ConversationService;
