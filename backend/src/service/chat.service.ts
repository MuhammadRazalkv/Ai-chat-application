import { Types } from 'mongoose';
import MessageRepository from '../repositories/message.repository';
import ConversationService from './conversation.service';
import IChatService from './interface/chat.service.interface';
import IGroqService from './interface/groq.service.interface';
import IModelRouterService from './interface/model-router.service.interface';

export default class ChatService implements IChatService {
  constructor(
    private _groqService: IGroqService,
    private _modelRouterService: IModelRouterService,
    private _conversationService: ConversationService,
    private _messageRepo: MessageRepository,
  ) {}
  // processChatMessage = async (message: string, userId: string, conversationId: string) => {
  //   // Selecting the appropriate model
  //   const selectedModal = this._modelRouterService.selectModel(message);

  //   // returning the result as a stream
  //   const stream = await this._grogService.generateResponse(message, selectedModal);
  //   return {
  //     stream,
  //     model: selectedModal,
  //     conversationId
  //   };
  // };

  processChatMessage = async (userId: string, message: string, conversationId?: string) => {
    // 1. Get or create conversation
    console.log('c,u', conversationId, userId);

    const conversation = await this._conversationService.getOrCreateConversation(
      userId,
      conversationId,
      message,
    );

    // 2. Get the previous conversation summary
    const previousSummary = conversation.summary;

    // 3. Select an appropriate model
    const selectedModel = this._modelRouterService.selectModel(message);

    // 4. Generate the AI response stream
    const stream = await this._groqService.generateResponse(
      message,
      selectedModel,
      previousSummary,
    );

    return {
      stream,
      model: selectedModel,
      conversationId: conversation._id.toString(),
      title: conversation.title,
      createdAt: conversation.createdAt,
      updatedAt: conversation.updatedAt,
    };
  };

  saveCompletedChat = async (
    conversationId: string,
    message: string,
    answer: string,
    summary: string,
    model: string,
  ): Promise<void> => {
    // 5. Save user message and assistant response
    await this._messageRepo.createMany([
      {
        conversationId: new Types.ObjectId(conversationId),
        role: 'user',
        content: message,
      },
      {
        conversationId: new Types.ObjectId(conversationId),
        role: 'assistant',
        content: answer,
        modelName: model,
      },
    ]);

    // 6. Update conversation summary
    await this._conversationService.updateSummary(conversationId, summary);
  };
}
