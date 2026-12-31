import IModelRouterService from './interface/model-router.service.interface';
import { MODELS } from '../constants/model.constants';
export default class ModelRouterService implements IModelRouterService {
  selectModel = (message: string) => {
    const normalizedMessage = message.toLowerCase();

    const complexPatterns = [
      /\b(debug|debugging|refactor|architecture|optimize)\b/,
      /\b(implement|build|design|algorithm)\b/,
      /\b(compare|analyze|evaluate|reason)\b/,
      /\b(code|programming|typescript|javascript)\b/,
    ];

    const isComplex = complexPatterns.some((pattern) => pattern.test(normalizedMessage));

    if (isComplex || message.length > 1200) {
      return MODELS.POWERFUL;
    }

    if (message.length < 120) {
      return MODELS.FAST;
    }

    return MODELS.BALANCED;
  };
}
