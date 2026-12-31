import { Sparkles } from 'lucide-react';

const AuthLoadingScreen = () => {
  return (
    <main className="dark relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background text-foreground">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px]" />

      <div className="relative flex flex-col items-center gap-6">
        {/* Logo */}
        <div className="relative flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-xl">
          <Sparkles className="size-7 animate-pulse text-primary" />
        </div>

        {/* Loading text */}
        <div className="space-y-2 text-center">
          <h1 className="text-lg font-semibold tracking-tight">
            Preparing your workspace
          </h1>
          <p className="text-sm text-muted-foreground">
            Getting everything ready for you...
          </p>
        </div>

        {/* Loading indicator */}
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((item) => (
            <span
              key={item}
              className="size-1.5 animate-bounce rounded-full bg-primary"
              style={{ animationDelay: `${item * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default AuthLoadingScreen;