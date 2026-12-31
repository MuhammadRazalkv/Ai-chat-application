export const validateMessage = (message: string): string | null => {
  if (!message.trim()) {
    return "Message cannot be empty";
  }

  if (message.trim().length > 4000) {
    return "Message cannot exceed 4000 characters";
  }

  return null;
};
