import { getInitials, useSelectedConversation } from "../../hooks/useSelectedConversation";
import { useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { useChatStore } from "../../store/useChatStore";
import { APP_NAME, AppLogo } from "../AppLogo";
import { DeleteConversationModal } from "./DeleteConversationModal";

import { SearchField, Tabs } from "@heroui/react";
import { MessageSquareIcon, UsersIcon, UserPlusIcon, UsersRoundIcon, PlusIcon } from "lucide-react";
import { ConversationRow } from "./ConversationRow";
import { UserRow } from "./UserRow";
import FriendsSidebar from "../friends/FriendsSidebar";
import PendingRequestsPanel from "../friends/PendingRequestsPanel";
import PrivacySettingsTab from "../friends/PrivacySettingsTab";
import BlockedUsersPanel from "../friends/BlockedUsersPanel";
import { CreateGroupModal } from "./CreateGroupModal";

function mapUserForList(user, onlineUsers, lastSeenByUser) {
  return {
    conversationId: user._id,
    id: user._id,
    name: user.fullName,
    username: user.username,
    avatarUrl: user.profilePic,
    initials: getInitials(user.fullName),
    isOnline: onlineUsers.includes(user._id),
    lastSeen: lastSeenByUser[user._id] ?? user.lastSeen,
    unreadCount: user.unreadCount || 0,
    lastMessage: user.lastMessage,
    peer: {
      name: user.fullName,
      avatarUrl: user.profilePic,
      initials: getInitials(user.fullName),
      isOnline: onlineUsers.includes(user._id),
      lastSeen: lastSeenByUser[user._id] ?? user.lastSeen,
    },
  };
}

function ChatSidebar({ onOpenProfile }) {
  const conversations = useChatStore((state) => state.conversations);
  const groups = useChatStore((state) => state.groups);
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [conversationToDelete, setConversationToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const users = useChatStore((state) => state.users);
  const deleteConversation = useChatStore((state) => state.deleteConversation);

  const searchQuery = useChatStore((state) => state.searchQuery);
  const setSearchQuery = useChatStore((state) => state.setSearchQuery);

  const sidebarTab = useChatStore((state) => state.sidebarTab);
  const setSidebarTab = useChatStore((state) => state.setSidebarTab);

  const setActiveConversationId = useChatStore((state) => state.setActiveConversationId);

  const onlineUsers = useAuthStore((state) => state.onlineUsers);
  const lastSeenByUser = useAuthStore((state) => state.lastSeenByUser);
  const authUser = useAuthStore((state) => state.authUser);

  const { activeConversationId, isLargeScreen } = useSelectedConversation();

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();

  const conversationUsers = conversations.map((user) => mapUserForList(user, onlineUsers, lastSeenByUser));
  const groupRows = groups.map((group) => ({
    conversationId: `group:${group._id}`,
    id: `group:${group._id}`,
    name: group.name,
    avatarUrl: group.profilePic,
    initials: getInitials(group.name),
    isGroup: true,
    unreadCount: group.unreadCount || 0,
    lastMessage: group.lastMessage,
    peer: { name: group.name, avatarUrl: group.profilePic, initials: getInitials(group.name), memberCount: group.members?.length || 0 },
  }));
  const allUsers = users.map((user) => mapUserForList(user, onlineUsers, lastSeenByUser));
  const totalUnread = conversations.reduce((total, conversation) => total + (conversation.unreadCount || 0), 0);

  const activeConversations = [...conversationUsers, ...groupRows.filter(g => g.lastMessage)].sort((a, b) => new Date(b.lastMessage?.createdAt || 0) - new Date(a.lastMessage?.createdAt || 0));

  const filteredConversations = normalizedSearchQuery
    ? [...activeConversations, ...groupRows.filter(g => !g.lastMessage)].filter((conversation) =>
      conversation.peer.name.toLowerCase().includes(normalizedSearchQuery) ||
      conversation.username?.toLowerCase().includes(normalizedSearchQuery)
    )
    : activeConversations;

  const filteredUsers = normalizedSearchQuery
    ? allUsers.filter((user) =>
        user.name.toLowerCase().includes(normalizedSearchQuery) ||
        user.username?.toLowerCase().includes(normalizedSearchQuery),
      )
    : allUsers;

  const handleDeleteConfirm = async () => {
    if (!conversationToDelete) return;
    setIsDeleting(true);
    try {
      const success = await deleteConversation(conversationToDelete.conversationId || conversationToDelete.id);
      if (success) {
        setConversationToDelete(null);
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <aside
      className={`w-full shrink-0 flex-col overflow-hidden border-r border-border bg-surface lg:w-[var(--zestiz-sidebar-width)] ${
        !isLargeScreen && activeConversationId ? "hidden lg:flex" : "flex"
      }`}
    >
      <div className="shrink-0 px-5 pb-4 pt-5">
        <div className="flex items-center gap-3">
          <AppLogo size={36} className="size-9 shrink-0 rounded-[10px]" alt="" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[16px] font-semibold tracking-[-0.03em]">{APP_NAME}</p>
            <p className="text-[11px] font-medium text-muted">Your people, close by</p>
          </div>
          <button
            type="button"
            className="flex size-9 items-center justify-center rounded-full border border-border bg-background text-muted transition hover:bg-surface-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Create a group"
            title="Create a group"
            onClick={() => setIsCreateGroupOpen(true)}
          >
            <PlusIcon className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      <Tabs
        selectedKey={sidebarTab}
        onSelectionChange={(key) => setSidebarTab(String(key))}
        variant="secondary"
        className="flex flex-1 flex-col overflow-y-auto"
      >
        <div className="shrink-0 px-4 pb-4">
          <SearchField
            fullWidth
            variant="secondary"
            className="w-full"
            aria-label="Search chats and people"
            value={searchQuery}
            onChange={setSearchQuery}
          >
            <SearchField.Group className="h-10 rounded-[10px] border border-border bg-background shadow-none focus-within:border-accent/60 focus-within:ring-2 focus-within:ring-accent/10">
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="Search chats and people" />
              {searchQuery ? <SearchField.ClearButton /> : null}
            </SearchField.Group>
          </SearchField>
        </div>

        <Tabs.ListContainer className="shrink-0 px-4 pb-3">
          <Tabs.List className="w-full gap-1 rounded-[10px] bg-background p-1">
            <Tabs.Tab id="chats" className="min-h-9 flex-1 justify-center gap-1.5 rounded-[7px] text-xs font-medium text-muted data-[selected=true]:bg-surface data-[selected=true]:text-foreground data-[selected=true]:shadow-sm">
              <MessageSquareIcon className="size-3.5" aria-hidden />
              Inbox
              {totalUnread > 0 ? <span className="ml-0.5 rounded-full bg-accent px-1.5 py-0.5 text-[10px] leading-none text-accent-foreground">{totalUnread > 99 ? "99+" : totalUnread}</span> : null}
            </Tabs.Tab>
            <Tabs.Tab id="users" className="min-h-9 flex-1 justify-center gap-1.5 rounded-[7px] text-xs font-medium text-muted data-[selected=true]:bg-surface data-[selected=true]:text-foreground data-[selected=true]:shadow-sm">
              <UsersIcon className="size-3.5" aria-hidden />
              People
            </Tabs.Tab>
            <Tabs.Tab id="friends" className="min-h-9 flex-1 justify-center gap-1.5 rounded-[7px] text-xs font-medium text-muted data-[selected=true]:bg-surface data-[selected=true]:text-foreground data-[selected=true]:shadow-sm">
              <UserPlusIcon className="size-3.5" aria-hidden />
              Friends
            </Tabs.Tab>
          </Tabs.List>
        </Tabs.ListContainer>

        <Tabs.Panel id="chats" className="flex-1 overflow-x-hidden overflow-y-auto px-2 pb-3 outline-none">
          <div className="flex items-center justify-between px-3 pb-2 pt-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-muted">Recent</p>
            <button type="button" className="inline-flex min-h-8 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-muted transition hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent" onClick={() => setIsCreateGroupOpen(true)}>
              <UsersRoundIcon className="size-3.5" aria-hidden />
              New group
            </button>
          </div>
          {filteredConversations.length === 0 ? (
            <div className="mx-2 mt-2 rounded-xl border border-dashed border-border px-4 py-6 text-center">
              <p className="text-sm font-medium">{searchQuery ? "No chats found" : "Your inbox is clear"}</p>
              <p className="mx-auto mt-1.5 max-w-52 text-xs leading-relaxed text-muted">
                {searchQuery ? "Try a name or a shorter search." : "Choose someone from People to start a conversation."}
              </p>
              {!searchQuery ? <button type="button" className="mt-3 text-xs font-semibold text-accent underline-offset-4 hover:underline" onClick={() => setSidebarTab("users")}>Browse people</button> : null}
            </div>
          ) : (
            filteredConversations.map((conversation) => (
              <ConversationRow
                key={conversation.id}
                user={conversation}
                selected={conversation.id === activeConversationId}
                onSelect={() => setActiveConversationId(conversation.id)}
                onProfile={() => onOpenProfile(conversation.id)}
                onDelete={() => setConversationToDelete(conversation)}
              />
            ))
          )}
        </Tabs.Panel>

        <Tabs.Panel id="users" className="flex-1 overflow-x-hidden overflow-y-auto px-2 pb-3 outline-none">
          <div className="flex items-center justify-between px-3 pb-2 pt-1">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-muted">People</p>
              <p className="mt-0.5 text-xs text-muted">Start a conversation or send a request</p>
            </div>
            <span className="rounded-md bg-background px-2 py-1 text-[11px] font-medium text-muted">{filteredUsers.length}</span>
          </div>
          {filteredUsers.length === 0 ? (
            <div className="mx-2 mt-2 rounded-xl border border-dashed border-border px-4 py-6 text-center">
              <p className="text-sm font-medium">{searchQuery ? "No people found" : "No people here yet"}</p>
              <p className="mt-1.5 text-xs text-muted">{searchQuery ? "Try searching by their name." : "People who join will show up here."}</p>
            </div>
          ) : (
            filteredUsers.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                selected={user.id === activeConversationId}
                onSelect={() => setActiveConversationId(user.id)}
                onProfile={() => onOpenProfile(user.id)}
              />
            ))
          )}
        </Tabs.Panel>

        <Tabs.Panel id="friends" className="flex-1 overflow-x-hidden overflow-y-auto outline-none">
          <div className="flex flex-col h-full pt-1">
            <PrivacySettingsTab />
            <PendingRequestsPanel />
            <BlockedUsersPanel />
            <FriendsSidebar />
          </div>
        </Tabs.Panel>
      </Tabs>
      <div className="shrink-0 border-t border-border px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-[10px] px-2.5 py-2 text-left transition hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          aria-label="Open my profile"
          onClick={() => authUser?._id && onOpenProfile(authUser._id)}
        >
          <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-background text-xs font-semibold text-accent">
            {authUser?.profilePic ? <img src={authUser.profilePic} alt="" className="size-full object-cover" /> : getInitials(authUser?.fullName || APP_NAME)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{authUser?.fullName || "Your profile"}</span>
            <span className="mt-0.5 block truncate text-[11px] text-muted">{authUser?.username ? `@${authUser.username}` : "Account and settings"}</span>
          </span>
          <span className="size-1.5 rounded-full bg-success" aria-label="Online" />
        </button>
      </div>
      {isCreateGroupOpen ? <CreateGroupModal onClose={() => setIsCreateGroupOpen(false)} /> : null}

      <DeleteConversationModal
        isOpen={!!conversationToDelete}
        onClose={() => setConversationToDelete(null)}
        onConfirm={handleDeleteConfirm}
        userName={conversationToDelete?.name}
        isGroup={conversationToDelete?.isGroup}
        isLoading={isDeleting}
      />
    </aside>
  );
}
export default ChatSidebar;
