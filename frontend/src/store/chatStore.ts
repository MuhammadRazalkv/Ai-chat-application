import type { IConversation, IMessage } from "@/constants/types/chat.types";
import { create } from "zustand";

interface ChatState {
  messages: IMessage[];
  isStreaming: boolean;
  error: string | null;
  conversationId: string | null;
  conversations: IConversation[];

  addMessage: (message: IMessage) => void;
  appendToMessage: (id: string, content: string) => void;
  setIsStreaming: (value: boolean) => void;
  setError: (error: string | null) => void;
  updateMessageModel: (id: string, model: string) => void;
  setConversationId: (id: string | null) => void;
  setMessages: (messages: IMessage[]) => void;
  setConversations: (conversations: IConversation[]) => void;
  addConversation: (conversation: IConversation) => void;
  removeMessage: (id: string) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  isStreaming: false,
  error: null,
  conversationId: new URLSearchParams(window.location.search).get("conversationId"),
  conversations: [],

  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),

  appendToMessage: (id, content) =>
    set((state) => ({
      messages: state.messages.map((message) =>
        message.id === id
          ? { ...message, content: message.content + content }
          : message,
      ),
    })),

  setIsStreaming: (value) => set({ isStreaming: value }),

  setError: (error) => set({ error }),

  updateMessageModel: (id, model) =>
    set((state) => ({
      messages: state.messages.map((message) =>
        message.id === id ? { ...message, model } : message,
      ),
    })),

  setConversationId: (id) => set({ conversationId: id }),

  setMessages: (messages) => set({ messages }),
  setConversations: (conversations) => set({ conversations }),
  addConversation: (conversation) =>
  set((state) => ({
    conversations: [
      conversation,
      ...state.conversations.filter(
        (item) => item._id !== conversation._id
      ),
    ],
  })),
  removeMessage: (id) =>
  set((state) => ({
    messages: state.messages.filter((message) => message.id !== id),
  })),
}));
