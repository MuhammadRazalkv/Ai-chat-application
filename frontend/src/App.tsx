import { useEffect, useState } from "react";
import MainLayout from "./layout/MainLayout";
import { createAnonymousToken } from "@/services/authService";
import AuthLoadingScreen from "./components/AuthLoadingScreen";

const App = () => {
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = localStorage.getItem("accessToken");

        if (!token) {
          await createAnonymousToken();
        }

        setIsAuthReady(true);
      } catch (error) {
        console.error(error);
      }
    };

    initializeAuth();
  }, []);

  if (!isAuthReady) {
    return <AuthLoadingScreen/>;
  }
  return (
    <main className="dark min-h-screen w-full bg-background text-foreground">
      <MainLayout />
    </main>
  );
};

export default App;
