import { Schema, model, Document } from 'mongoose';

export interface IConversation extends Document {
  userId: string;
  title: string;
  summary: string;
  createdAt: Date;
  updatedAt: Date;
}

const conversationSchema = new Schema<IConversation>(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      default: 'New Chat',
    },
    summary: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const Conversation = model<IConversation>(
  'Conversation',
  conversationSchema
);

export default Conversation;