import { Textarea } from "@/components/ui/textarea";
import { validateMessage } from "@/features/utils/chatValidation";

interface ChatInputProps {
  value: string;
  error: string | null;
  onChange: (value: string) => void;
  setError: (value: string) => void;
}

const ChatInput = ({ value, onChange, error, setError }: ChatInputProps) => {
  return (
    <>
      <div className="w-full">
        <Textarea
          placeholder="Type your message here..."
          className="min-h-12 resize-none border-0 shadow-none focus-visible:ring-0"
          onChange={(e) => {
            onChange(e.target.value);
            if (validateMessage(value) === null) {
              setError("");
            }
          }}
          value={value}
        />
        {error && <p className="mt-2 px-2 text-sm text-red-500">{error}</p>}
      </div>
    </>
  );
};

export default ChatInput;
