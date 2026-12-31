import { ApiError } from "@/constants/api.error";
import type {
  IChatMetadata,
  IConversation,
  IMessage,
} from "@/constants/types/chat.types";

const API_URL = import.meta.env.VITE_API_URL;

interface IConversationMessageResponse {
  _id: string;
  role: "user" | "assistant";
  content: string;
  modelName?: string;
}
export const sendMessage = async (
  message: string,
  conversationId: string | null,
  onChunk: (content: string) => void,
  onMetadata: (metadata: IChatMetadata) => void,
) => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ message, conversationId }),
  });

  if (!response.ok) {
    const result = await response.json().catch(() => null);

    throw new ApiError(
      result?.message || "Failed to generate response",
      response.status,
    );
  }

  if (!response.body) {
    throw new Error("Response stream is unavailable");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  let buffer = "";

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      const events = buffer.split("\n\n");
      buffer = events.pop() ?? "";

      for (const event of events) {
        const eventType =
          event
            .split("\n")
            .find((line) => line.startsWith("event: "))
            ?.slice(7) ?? "message";

        const data = event
          .split("\n")
          .filter((line) => line.startsWith("data: "))
          .map((line) => line.slice(6))
          .join("\n");

        if (!data) continue;

        if (data === "[DONE]") return;

        const parsed = JSON.parse(data);

        if (eventType === "metadata") {
          onMetadata(parsed as IChatMetadata);
        } else if (eventType === "error") {
          throw new Error(parsed.message);
        } else {
          onChunk(parsed.content);
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
};

export const getConversationMessages = async (
  conversationId: string,
): Promise<IMessage[]> => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(
    `${API_URL}/api/conversations/${conversationId}/messages`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch conversation messages");
  }

  const result: { success: boolean; data: IConversationMessageResponse[] } =
    await response.json();

  return result.data.map((message) => ({
    id: message._id,
    role: message.role,
    content: message.content,
    model: message.modelName,
  }));
};

export const getUserConversations = async (): Promise<IConversation[]> => {
  const token = localStorage.getItem("accessToken");
  const response = await fetch(`${API_URL}/api/conversations`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch conversations");
  }

  const result: {
    success: boolean;
    data: IConversation[];
  } = await response.json();

  return result.data;
};
