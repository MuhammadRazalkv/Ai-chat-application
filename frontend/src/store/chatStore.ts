import type { IMessage } from "@/constants/types/chat.types";
import { create } from "zustand";

interface ChatState {
  messages: IMessage[];
  isStreaming: boolean;
  error: string | null;

  addMessage: (message: IMessage) => void;
  appendToMessage: (id: string, content: string) => void;
  setIsStreaming: (value: boolean) => void;
  setError: (error: string | null) => void;
  updateMessageModel: (id: string, model: string) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  isStreaming: false,
  error: null,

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
}));
