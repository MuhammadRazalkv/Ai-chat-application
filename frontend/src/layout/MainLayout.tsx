import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import ChatContainer from "@/features/chat/components/ChatContainer";
import { useChatStore } from "@/store/chatStore";
import { useEffect } from "react";
import { getUserConversations } from "@/services/chatService";
const MainLayout = () => {
  const { setConversations } = useChatStore();

  useEffect(() => {
    const loadConversations = async () => {
      try {
        const conversations = await getUserConversations();
        setConversations(conversations);
      } catch (error) {
        console.error("Failed to load conversations:", error);
      }
    };

    loadConversations();
  }, [setConversations]);
  return (
    <SidebarProvider defaultOpen={false}>
      <div className="flex h-screen w-full overflow-hidden">
        <AppSidebar />

        <main className="flex min-w-0 flex-1 flex-col">
          {/* Chat header */}
          <header className="flex h-14 shrink-0 items-center border-b px-4">
            <SidebarTrigger />
          </header>

          {/* Chat content */}
          <ChatContainer />
        </main>
      </div>
    </SidebarProvider>
  );
};

export default MainLayout;
