import { Router } from 'express';
import { validateRequest } from '../middlewares/request.middleware';
import { chatSchema } from '../validators/chat.validator';
import ChatController from '../controller/chat.controller';
import ChatService from '../service/chat.service';
import GroqService from '../service/grog.service';
import ModelRouterService from '../service/model-router.service';

const chatRouter = Router();
const modelRouterService = new ModelRouterService();
const groqService = new GroqService();
const chatService = new ChatService(groqService,modelRouterService);
const chatController = new ChatController(chatService);

chatRouter.post('/chat', validateRequest(chatSchema), chatController.createChatCompletion);

export default chatRouter;
