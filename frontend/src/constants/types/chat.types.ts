export interface IMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  model?: string
}

export interface IConversation {
  _id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
}
export interface IChatMetadata {
  model: string;
  conversationId: string;
  title: string;
}