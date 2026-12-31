import { Button } from "@/components/ui/button";
import ChatInput from "./ChatInput";
import { ArrowUpIcon } from "lucide-react";
// import WelcomeMsg from "@/components/WelcomeMsg";
import { useState } from "react";
// import { validateMessage } from "@/features/utils/chatValidation";
import { sendMessage } from "@/services/chatService";
import { useChatStore } from "@/store/chatStore";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Spinner } from "@/components/ui/spinner";
import { Sparkles } from "lucide-react";

const ChatContainer = () => {
  const [message, setMessage] = useState("");
  // const [error, setError] = useState("");
  // const [response, setResponse] = useState("");
  // const handleSubmit = async () => {
  //   const error = validateMessage(message);

  //   if (error) {
  //     setError(error);
  //     return;
  //   }

  //   console.log(message);

  //   try {
  //     setMessage('')
  //     await sendMessage(message, (chunk) => {
  //       setResponse((pre) => `${pre + chunk}`);
  //     });
  //     // setMessage("");
  //     // console.log("res", res);
  //   } catch {
  //     console.log("error");
  //   }
  // };

  const {
    messages,
    addMessage,
    appendToMessage,
    isStreaming,
    setIsStreaming,
    setError,
    error,
    updateMessageModel,
  } = useChatStore();

  const handleSubmit = async () => {
    const userMessage = message.trim();

    if (!userMessage || isStreaming) return;

    const userMessageId = crypto.randomUUID();
    const assistantMessageId = crypto.randomUUID();

    // Add user's message
    addMessage({
      id: userMessageId,
      role: "user",
      content: userMessage,
    });

    // Create an empty assistant message
    addMessage({
      id: assistantMessageId,
      role: "assistant",
      content: "",
    });

    setMessage("");
    setError(null);
    setIsStreaming(true);

    try {
      await sendMessage(
        userMessage,
        (chunk) => {
          appendToMessage(assistantMessageId, chunk);
        },
        (model) => updateMessageModel(assistantMessageId, model),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Messages area */}
      <div className="flex flex-1 flex-col overflow-y-auto">
        {/* {response ? <p>{response}</p> : <WelcomeMsg />} */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex w-full ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`min-w-0 max-w-[85%] ${
                    msg.role === "user"
                      ? "rounded-2xl bg-secondary px-4 py-3"
                      : "w-full max-w-full"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <>
                      {msg.model && (
                        <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                          <Sparkles className="size-3.5" />
                          <span>{msg.model}</span>
                        </div>
                      )}

                      <div
                        className="prose prose-sm dark:prose-invert max-w-none
                        prose-headings:font-semibold
                        prose-p:leading-7
                        prose-pre:rounded-xl
                        prose-pre:border
                        prose-pre:border-border
                        prose-pre:bg-muted
                        prose-code:before:content-none
                        prose-code:after:content-none
                        prose-a:text-primary
                        prose-a:underline"
                      >
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    </>
                  ) : (
                    <p className="whitespace-pre-wrap wrap-break-word">
                      {msg.content}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {error && (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Input area */}
      <div className="w-full p-4">
        <form onSubmit={(e) => [e.preventDefault(), handleSubmit()]}>
          <div className="mx-auto flex w-full max-w-3xl items-end gap-2 rounded-xl border bg-background p-2">
            <div className="min-w-0 flex-1">
              <ChatInput
                value={message}
                onChange={setMessage}
                error={error}
                setError={setError}
              />
            </div>

            <Button
              disabled={isStreaming || !message.trim()}
              variant="default"
              className="p-4"
              size="icon-lg"
              aria-label="Send message"
              type="submit"
            >
              {isStreaming ? <Spinner /> : <ArrowUpIcon />}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatContainer;
