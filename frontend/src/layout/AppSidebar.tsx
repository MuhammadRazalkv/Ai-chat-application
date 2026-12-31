import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useChatStore } from "@/store/chatStore";
import { MessageSquare, Plus } from "lucide-react";

export function AppSidebar() {
  const { setConversationId, setMessages, conversations, setError } =
    useChatStore();

  const handleSelectConversation = (conversationId: string) => {
    setConversationId(conversationId);
    setMessages([]);

    const url = new URL(window.location.href);
    url.searchParams.set("conversationId", conversationId);

    window.history.pushState({}, "", url);
  };
  const handleNewChat = () => {
    setConversationId(null);
    setMessages([]);
    setError(null);

    const url = new URL(window.location.href);
    url.searchParams.delete("conversationId");

    window.history.pushState({}, "", url);
  };
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center justify-between px-2 py-2">
          <h2 className="font-semibold">AI Chat</h2>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleNewChat}>
                  <Plus />
                  <span>New Chat</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Chat History</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {conversations.map((conversation) => (
                <SidebarMenuItem key={conversation._id}>
                  <SidebarMenuButton
                    onClick={() => handleSelectConversation(conversation._id)}
                  >
                    <MessageSquare />
                    <span className="truncate">{conversation.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  );
}
