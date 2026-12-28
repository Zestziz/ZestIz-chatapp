import { useWallpaper } from "../context/wallpaper";
import { useChatStore } from "../store/useChatStore";
import { useFriendStore } from "../store/useFriendStore";
import { useSelectedConversation } from "../hooks/useSelectedConversation";
import { useBackHandler } from "../hooks/useBackHandler";
import { useEffect, useCallback, lazy, Suspense } from "react";
import ChatSidebar from "../components/chat/ChatSidebar";
import { ChatHeader } from "../components/chat/ChatHeader";
import { MessageList } from "../components/chat/MessageList";
import { ChatComposer } from "../components/chat/ChatComposer";

import { ErrorBoundary } from "../components/common/ErrorBoundary";

const ProfileModal = lazy(() =>
  import("../components/profile/ProfileModal").then((module) => ({
    default: module.ProfileModal,
  }))
);

function ChatPage() {
  const { frameStyle } = useWallpaper();
  const openProfile = useChatStore((state) => state.openProfile);
  const profileUser = useChatStore((state) => state.profileUser);
  const closeProfile = useChatStore((state) => state.closeProfile);
  const setActiveConversationId = useChatStore((state) => state.setActiveConversationId);

  const getConversations = useChatStore((state) => state.getConversations);
  const getMessages = useChatStore((state) => state.getMessages);
  const getGroupMessages = useChatStore((state) => state.getGroupMessages);
  const getGroups = useChatStore((state) => state.getGroups);
  const getUsers = useChatStore((state) => state.getUsers);
  const getFriends = useFriendStore((state) => state.getFriends);
  const getPendingRequests = useFriendStore((state) => state.getPendingRequests);
  const subscribeToMessages = useChatStore((state) => state.subscribeToMessages);
  const unsubscribeFromMessages = useChatStore((state) => state.unsubscribeFromMessages);

  const { activeConversation, activeConversationId, isLargeScreen } = useSelectedConversation();

  // Profile modal: back button closes it
  const handleProfileBack = useCallback(() => {
    closeProfile();
  }, [closeProfile]);
  useBackHandler(!!profileUser, handleProfileBack, "profile");

  // Active chat on mobile: back button returns to sidebar
  const handleChatBack = useCallback(() => {
    setActiveConversationId(null);
  }, [setActiveConversationId]);
  const isMobileChatOpen = !isLargeScreen && !!activeConversationId;
  useBackHandler(isMobileChatOpen, handleChatBack, "chat");

  useEffect(() => {
    Promise.allSettled([getUsers(), getConversations(), getGroups(), getFriends(), getPendingRequests()]);
  }, [getConversations, getGroups, getUsers, getFriends, getPendingRequests]);

  useEffect(() => {
    subscribeToMessages();
    return () => unsubscribeFromMessages();
  }, [subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    if (!activeConversationId) return;

    if (activeConversationId.startsWith("group:")) getGroupMessages(activeConversationId.slice(6));
    else getMessages(activeConversationId);
  }, [getGroupMessages, getMessages, activeConversationId]);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background p-0 text-foreground sm:p-3 lg:p-4" style={frameStyle}>
      <div className="mx-auto flex h-full w-full min-h-0 max-w-[1680px] flex-1 overflow-hidden border-border bg-surface text-foreground sm:rounded-[16px] sm:border sm:shadow-[0_14px_48px_-30px_rgba(30,38,30,0.28)]">
        <ChatSidebar onOpenProfile={openProfile} />

        <div
          className={`flex-1 flex-col overflow-hidden ${
            !isLargeScreen && !activeConversationId ? "hidden lg:flex" : "flex min-w-0"
          }`}
        >
          <ChatHeader />
          <ErrorBoundary>
            <MessageList />
          </ErrorBoundary>

          {activeConversation ? <ChatComposer /> : null}
        </div>
      </div>
      <Suspense fallback={null}>
        <ProfileModal key={profileUser?._id || "closed"} />
      </Suspense>
    </div>
  );
}

export default ChatPage;
