const API_URL = import.meta.env.VITE_API_URL;

export const sendMessage = async (
  message: string,
  onChunk: (content: string) => void,
  onModel: (model: string) => void,
) => {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate response");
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
          onModel(parsed.model);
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
