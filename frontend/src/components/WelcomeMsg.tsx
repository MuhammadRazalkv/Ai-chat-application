const WelcomeMsg = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <h1 className="text-2xl font-semibold">
        What can I help you with today?
      </h1>
      <p className="mt-2 text-muted-foreground">
        Ask anything, explore ideas, or get help with a task.
      </p>
    </div>
  );
};

export default WelcomeMsg;
