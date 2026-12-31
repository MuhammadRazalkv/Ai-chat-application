import IChatService from './interface/chat.service.interface';
import IGroqService from './interface/groq.service.interface';
import IModelRouterService from './interface/model-router.service.interface';

export default class ChatService implements IChatService {
  constructor(
    private _grogService: IGroqService,
    private _modelRouterService: IModelRouterService,
  ) {}
  processChatMessage = async (message: string) => {
    // Selecting the appropriate model
    const selectedModal = this._modelRouterService.selectModel(message);

    // returning the result as a stream
    const stream = await this._grogService.generateResponse(message, selectedModal);
    return {
      stream,
      model: selectedModal,
    };
  };
}
