import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import ChatContainer from "@/features/chat/components/ChatContainer";
const MainLayout = () => {
  return (
    <SidebarProvider>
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
