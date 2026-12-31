import Conversation from '../models/conversation.model';

class ConversationRepository {
  create = async (userId: string, title = 'New Chat') => {
    return await Conversation.create({
      userId,
      title,
      summary: '',
    });
  };

  findByIdAndUserId = async (
    conversationId: string,
    userId: string
  ) => {
    return await Conversation.findOne({
      _id: conversationId,
      userId,
    });
  };

  updateSummary = async (
    conversationId: string,
    summary: string
  ) => {
    return await Conversation.findByIdAndUpdate(
      conversationId,
      { summary },
      { returnDocument: 'after' }
    );
  };

  findAllByUserId = async (userId: string) => {
    return await Conversation.find({ userId }).sort({
      updatedAt: -1,
    });
  };
}

export default ConversationRepository;