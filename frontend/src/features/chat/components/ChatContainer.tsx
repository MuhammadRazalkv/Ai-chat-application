import { Button } from "@/components/ui/button";
import ChatInput from "./ChatInput";
import { ArrowUpIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getConversationMessages, sendMessage } from "@/services/chatService";
import { useChatStore } from "@/store/chatStore";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Spinner } from "@/components/ui/spinner";
import { Sparkles } from "lucide-react";
import SkeletonScreen from "@/components/SkeletonScreen";
import WelcomeMsg from "@/components/WelcomeMsg";
import { ApiError } from "@/constants/api.error";

const ChatContainer = () => {
  const [message, setMessage] = useState("");

  const skipNextHistoryLoad = useRef(false);

  const {
    messages,
    addMessage,
    appendToMessage,
    isStreaming,
    setIsStreaming,
    setError,
    error,
    updateMessageModel,
    conversationId,
    setConversationId,
    setMessages,
    addConversation,
    removeMessage,
  } = useChatStore();
  const [isLoadingHistory, setIsLoadingHistory] = useState(
    Boolean(conversationId),
  );

  useEffect(() => {
    if (skipNextHistoryLoad.current) {
      skipNextHistoryLoad.current = false;
      return;
    }

    if (!conversationId) {
      setMessages([]);
      return;
    }

    let cancelled = false;

    const loadMessages = async () => {
      setIsLoadingHistory(true);

      try {
        const history = await getConversationMessages(conversationId);

        if (!cancelled) {
          setMessages(history);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to load conversation:", error);
          setMessages([]);
          setError("Failed to load conversation.");
        }
      } finally {
        if (!cancelled) {
          setIsLoadingHistory(false);
        }
      }
    };

    loadMessages();

    return () => {
      cancelled = true;
    };
  }, [conversationId, setMessages, setError]);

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
      // await sendMessage(
      //   userMessage,
      //   (chunk) => {
      //     appendToMessage(assistantMessageId, chunk);
      //   },
      //   (model) => updateMessageModel(assistantMessageId, model),
      // );
      await sendMessage(
        userMessage,
        conversationId,
        (chunk) => appendToMessage(assistantMessageId, chunk),
        (metadata) => {
          updateMessageModel(assistantMessageId, metadata.model);

          if (!conversationId) {
            skipNextHistoryLoad.current = true;
            setConversationId(metadata.conversationId);

            const url = new URL(window.location.href);
            url.searchParams.set("conversationId", metadata.conversationId);
            window.history.pushState({}, "", url);
          }

          addConversation({
            _id: metadata.conversationId,
            title: metadata.title,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
        },
      );
    } catch (err) {
      if (err instanceof ApiError && err.statusCode === 404) {
        setConversationId(null);

        const url = new URL(window.location.href);
        url.searchParams.delete("conversationId");

        window.history.replaceState({}, "", url);

        setError("This conversation no longer exists. Please try again.");
        removeMessage(assistantMessageId);
        return;
      }

      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Messages area */}
      <div className="flex flex-1 flex-col overflow-y-auto">
        <div className="flex-1 overflow-y-auto">
          {isLoadingHistory ? (
            <SkeletonScreen />
          ) : messages.length === 0 ? (
            <WelcomeMsg />
          ) : (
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

                        <div className="prose prose-sm dark:prose-invert max-w-none prose-headings:font-semibold prose-p:leading-7 prose-pre:rounded-xl prose-pre:border prose-pre:border-border prose-pre:bg-muted prose-code:before:content-none prose-code:after:content-none prose-a:text-primary prose-a:underline">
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
          )}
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
