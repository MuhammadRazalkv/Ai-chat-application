import { Router } from 'express';
import { validateRequest } from '../middlewares/request.middleware';
import { chatSchema } from '../validators/chat.validator';
import ChatController from '../controller/chat.controller';
import ChatService from '../service/chat.service';
import GroqService from '../service/grog.service';
import ModelRouterService from '../service/model-router.service';
import authMiddleware from '../middlewares/auth.middleware';
import ConversationService from '../service/conversation.service';
import MessageRepository from '../repositories/message.repository';
import ConversationRepository from '../repositories/conversation.repository';

const chatRouter = Router();
const modelRouterService = new ModelRouterService();
const groqService = new GroqService();
const conversationRepo = new ConversationRepository();
const messageRepo = new MessageRepository();
const conversationService = new ConversationService(conversationRepo, messageRepo);
const chatService = new ChatService(
  groqService,
  modelRouterService,
  conversationService,
  messageRepo,
);
const chatController = new ChatController(chatService, conversationService);

chatRouter
  .post('/chat', authMiddleware, validateRequest(chatSchema), chatController.createChatCompletion)
  .get('/conversations', authMiddleware, chatController.getUserConversations)
  .get(
    '/conversations/:conversationId/messages',
    authMiddleware,
    chatController.getConversationMessages,
  )
export default chatRouter;
