import { useState, useRef, useEffect } from "react";
import { Avatar, Button } from "@heroui/react";
import { BellIcon, ChevronLeftIcon, MoreHorizontalIcon, PinIcon, SearchIcon, Volume2Icon, VolumeXIcon, XIcon, UserMinus, Ban, Trash2 } from "lucide-react";
import { AvatarWithOnlineIndicator } from "./AvatarWithOnlineIndicator";
import { DeleteConversationModal } from "./DeleteConversationModal";

import { ThemePresetPicker } from "../ThemePresetPicker";
import { ThemeToggle } from "../ThemeToggle";
import { WallpaperPicker } from "../WallpaperPicker";

import { useChatStore } from "../../store/useChatStore";
import { useAuthStore } from "../../store/useAuthStore";
import { useFriendStore } from "../../store/useFriendStore";
import { useSelectedConversation } from "../../hooks/useSelectedConversation";
import { formatLastSeen, formatMessageTime } from "../../lib/utils";
import { GroupDetailsModal } from "./GroupDetailsModal";
import { PinnedMessagesPanel } from "./PinnedMessagesPanel";

export function ChatHeader() {
  const [isMessageSearchOpen, setIsMessageSearchOpen] = useState(false);
  const [messageSearchInput, setMessageSearchInput] = useState("");
  const [messageSearchConversationId, setMessageSearchConversationId] = useState(null);
  const menuRef = useRef(null);
  const searchInputRef = useRef(null);

  const isSoundEnabled = useChatStore((state) => state.isSoundEnabled);
  const setActiveConversationId = useChatStore((state) => state.setActiveConversationId);
  const setSoundEnabled = useChatStore((state) => state.setSoundEnabled);
  const notificationSettings = useAuthStore((state) => state.notificationSettings);
  const enableNotifications = useAuthStore((state) => state.enableNotifications);
  const setNotificationSettings = useAuthStore((state) => state.setNotificationSettings);
  const [isGroupDetailsOpen, setIsGroupDetailsOpen] = useState(false);
  const [isPinnedOpen, setIsPinnedOpen] = useState(false);
  const [isUtilitiesOpen, setIsUtilitiesOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const deleteConversation = useChatStore((state) => state.deleteConversation);
  const searchMessages = useChatStore((state) => state.searchMessages);
  const searchResults = useChatStore((state) => state.searchResults);
  const isSearchingMessages = useChatStore((state) => state.isSearchingMessages);
  const clearMessageSearch = useChatStore((state) => state.clearMessageSearch);
  const setSearchTargetMessageId = useChatStore((state) => state.setSearchTargetMessageId);
  const selectedUserFromStore = useChatStore((state) => state.selectedUser);
  const selectedGroup = useChatStore((state) => state.selectedGroup);

  const friends = useFriendStore((state) => state.friends);
  const removeFriend = useFriendStore((state) => state.removeFriend);
  const blockUser = useFriendStore((state) => state.blockUser);

  const { activeConversation, isLargeScreen } = useSelectedConversation();
  const getPinnedMessages = useChatStore((state) => state.getPinnedMessages);

  useEffect(() => {
    if (isMessageSearchOpen && messageSearchConversationId === activeConversation?.id) {
      searchInputRef.current?.focus();
    }
  }, [activeConversation?.id, isMessageSearchOpen, messageSearchConversationId]);

  const isSearchVisible =
    isMessageSearchOpen && messageSearchConversationId === activeConversation?.id;

  useEffect(() => {
    if (!isSearchVisible || !activeConversation?.id) return undefined;
    const timeoutId = window.setTimeout(() => {
      searchMessages(activeConversation.id, messageSearchInput);
    }, 350);
    return () => window.clearTimeout(timeoutId);
  }, [activeConversation?.id, isSearchVisible, messageSearchInput, searchMessages]);

  const closeMessageSearch = () => {
    setIsMessageSearchOpen(false);
    setMessageSearchInput("");
    setMessageSearchConversationId(null);
    clearMessageSearch();
  };

  const selectedUser =
    selectedUserFromStore ||
    (activeConversation ? { _id: activeConversation.id, id: activeConversation.id } : null);

  const isFriend = Boolean(
    selectedUser &&
      friends.some(
        (f) => (f._id || f.id) === (selectedUser._id || selectedUser.id)
      )
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    if (isUtilitiesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isUtilitiesOpen]);

  const handleBlock = async () => {
    const userId = selectedUser?._id || selectedUser?.id;
    if (!userId) return;
    setIsUtilitiesOpen(false);
    await blockUser(userId);
    useChatStore.getState().setSelectedUser(null);
    useChatStore.getState().setActiveConversationId(null);
  };

  const handleUnfriend = async () => {
    const userId = selectedUser?._id || selectedUser?.id;
    if (!userId) return;
    setIsUtilitiesOpen(false);
    await removeFriend(userId);
  };

  const handleDeleteConversation = async () => {
    const targetId = activeConversation?.id || selectedUser?._id || selectedUser?.id;
    if (!targetId) return;
    setIsDeleting(true);
    try {
      const success = await deleteConversation(targetId);
      if (success) {
        setIsDeleteModalOpen(false);
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <header className="sticky top-0 z-20 flex min-h-[68px] shrink-0 items-center gap-2 border-b border-border bg-surface px-3 sm:gap-3 sm:px-5">
      {activeConversation && !isLargeScreen ? (
        <Button
          variant="ghost"
          size="md"
          isIconOnly
          className="size-10 shrink-0 rounded-[9px]"
          aria-label="Back to conversations"
          onPress={() => setActiveConversationId(null)}
        >
          <ChevronLeftIcon className="size-5" strokeWidth={2} />
        </Button>
      ) : null}

      {activeConversation ? (
        <button type="button" className="flex min-w-0 flex-1 items-center gap-3 rounded-[9px] py-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" onClick={() => activeConversation.isGroup && setIsGroupDetailsOpen(true)}>
          <AvatarWithOnlineIndicator isOnline={!activeConversation.isGroup && (activeConversation.peer.isOnline ?? false)}>
            <Avatar className="size-10 shrink-0">
              <Avatar.Image
                alt={activeConversation.peer.name}
                src={activeConversation.peer.avatarUrl}
              />
              <Avatar.Fallback className="bg-surface-secondary text-sm font-semibold">
                {activeConversation.peer.initials}
              </Avatar.Fallback>
            </Avatar>
          </AvatarWithOnlineIndicator>

          <div className="min-w-0 flex-1 text-left">
            <p className="truncate text-[14px] font-semibold leading-tight">
              {activeConversation.peer.name}
            </p>
            <p className="mt-1 truncate text-[11px] text-muted">
              {activeConversation.isGroup ? `${selectedGroup?.members?.length || activeConversation.peer.memberCount || 0} members` : activeConversation.peer.isOnline ? (
                <span className="font-medium text-success">Available now</span>
              ) : formatLastSeen(activeConversation.peer.lastSeen)}
            </p>
          </div>
        </button>
      ) : (
        <div className="min-w-0 flex-1 py-2">
          <p className="truncate font-serif text-[20px] leading-tight tracking-[-0.03em]">Messages</p>
          <p className="mt-1 truncate text-[11px] text-muted">A quieter place to catch up</p>
        </div>
      )}

      <div className="ml-auto flex shrink-0 items-center gap-1">
        {activeConversation ? (
          <div className="relative">
            <Button variant="ghost" size="md" isIconOnly className="size-10 rounded-[9px]" aria-label="Pinned messages" title="Pinned messages" onPress={() => { setIsPinnedOpen((open) => !open); if (!isPinnedOpen) getPinnedMessages(activeConversation.id); }}>
              <PinIcon className="size-[17px]" aria-hidden />
            </Button>
            {isPinnedOpen ? <PinnedMessagesPanel onClose={() => setIsPinnedOpen(false)} /> : null}
          </div>
        ) : null}

        {activeConversation ? (
          <Button
            variant="ghost"
            size="md"
            isIconOnly
            className="size-10 rounded-[9px]"
            aria-label="Search messages"
            title="Search messages"
            onPress={() => {
              setMessageSearchInput("");
              setMessageSearchConversationId(activeConversation.id);
              setIsMessageSearchOpen(true);
            }}
          >
            <SearchIcon className="size-[17px]" aria-hidden />
          </Button>
        ) : null}

        <div className="relative" ref={menuRef}>
          <Button variant="ghost" size="md" isIconOnly className={`size-10 rounded-[9px] ${isUtilitiesOpen ? "bg-background" : ""}`} aria-label="More options" title="More options" aria-expanded={isUtilitiesOpen} onPress={() => setIsUtilitiesOpen((open) => !open)}>
            <MoreHorizontalIcon className="size-[19px]" aria-hidden />
          </Button>
          {isUtilitiesOpen ? (
            <div className="absolute right-0 top-[calc(100%+8px)] z-50 flex max-h-[min(75dvh,36rem)] w-[min(20rem,calc(100vw-1.5rem))] flex-col gap-1 overflow-y-auto rounded-[12px] border border-border bg-overlay p-2 shadow-[0_18px_42px_-22px_rgba(25,32,25,0.38)]">
              <p className="px-2 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">Preferences</p>
              <Button className="w-full justify-start rounded-[8px]" size="sm" variant="flat" onPress={async () => { if (notificationSettings.enabled) setNotificationSettings({ ...notificationSettings, enabled: false }); else await enableNotifications(); }}>
                <BellIcon className="size-4" aria-hidden />
                {notificationSettings.enabled ? "Notifications on" : "Turn on notifications"}
              </Button>
              <label className="flex min-h-9 items-center justify-between rounded-[8px] px-2 text-xs text-muted hover:bg-background">
                Messages<input type="checkbox" className="accent-accent" checked={notificationSettings.messages} onChange={(event) => setNotificationSettings({ ...notificationSettings, messages: event.target.checked })} />
              </label>
              <label className="flex min-h-9 items-center justify-between rounded-[8px] px-2 text-xs text-muted hover:bg-background">
                Friend requests<input type="checkbox" className="accent-accent" checked={notificationSettings.friendRequests} onChange={(event) => setNotificationSettings({ ...notificationSettings, friendRequests: event.target.checked })} />
              </label>
              <Button variant="flat" size="sm" className="w-full justify-start rounded-[8px]" aria-pressed={isSoundEnabled} onPress={() => setSoundEnabled(!isSoundEnabled)}>
                {isSoundEnabled ? <Volume2Icon className="size-4" aria-hidden /> : <VolumeXIcon className="size-4" aria-hidden />}
                Message sounds {isSoundEnabled ? "on" : "off"}
              </Button>
              <div className="my-1 border-t border-border" />
              <div className="grid grid-cols-3 gap-1">
                <div className="flex flex-col items-center gap-1 rounded-[8px] bg-background px-1 py-2 text-[10px] text-muted"><span>Theme</span><ThemeToggle /></div>
                <div className="flex flex-col items-center gap-1 rounded-[8px] bg-background px-1 py-2 text-[10px] text-muted"><span>Accent</span><ThemePresetPicker /></div>
                <div className="flex flex-col items-center gap-1 rounded-[8px] bg-background px-1 py-2 text-[10px] text-muted"><span>Backdrop</span><WallpaperPicker /></div>
              </div>
              {activeConversation && !activeConversation.isGroup ? (
                <>
                  <div className="my-1 border-t border-border" />
                  {isFriend ? <button type="button" onClick={handleUnfriend} className="flex min-h-9 items-center gap-2 rounded-[8px] px-2.5 text-left text-sm text-foreground transition hover:bg-background"><UserMinus className="size-4" />Remove friend</button> : null}
                  <button type="button" onClick={handleBlock} className="flex min-h-9 items-center gap-2 rounded-[8px] px-2.5 text-left text-sm text-danger transition hover:bg-danger/10"><Ban className="size-4" />Block person</button>
                  <button type="button" onClick={() => { setIsUtilitiesOpen(false); setIsDeleteModalOpen(true); }} className="flex min-h-9 items-center gap-2 rounded-[8px] px-2.5 text-left text-sm text-danger transition hover:bg-danger/10"><Trash2 className="size-4" />Clear conversation</button>
                </>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      {isSearchVisible && activeConversation ? (
        <div className="absolute left-2 right-2 top-full z-40 border-b border-border bg-background p-2 shadow-lg sm:left-auto sm:right-2 sm:w-80">
          <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-2">
            <SearchIcon className="size-4 shrink-0 text-muted" aria-hidden />
            <input
              ref={searchInputRef}
              value={messageSearchInput}
              onChange={(event) => setMessageSearchInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") closeMessageSearch();
              }}
              placeholder="Search messages..."
              className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-muted"
              aria-label="Search messages"
            />
            <Button
              variant="ghost"
              size="sm"
              isIconOnly
              aria-label="Close message search"
              onPress={closeMessageSearch}
            >
              <XIcon className="size-4" />
            </Button>
          </div>
          {messageSearchInput.trim() ? (
            <div className="mt-2 max-h-64 overflow-y-auto">
              {isSearchingMessages ? (
                <p className="px-2 py-3 text-xs text-muted">Searching...</p>
              ) : searchResults.length > 0 ? (
                <>
                  <p className="px-2 pb-1 text-xs text-muted">
                    {searchResults.length} {searchResults.length === 1 ? "result" : "results"}
                  </p>
                  {searchResults.map((result) => (
                    <button
                      key={result.messageId}
                      type="button"
                      className="block w-full rounded-lg px-2 py-2 text-left hover:bg-accent-soft"
                      onClick={() => {
                        setSearchTargetMessageId(result.messageId);
                        setIsMessageSearchOpen(false);
                      }}
                    >
                      <span className="block truncate text-sm">{result.text}</span>
                      <span className="text-[11px] text-muted">
                        {formatMessageTime(result.createdAt)}
                      </span>
                    </button>
                  ))}
                </>
              ) : (
                <p className="px-2 py-3 text-xs text-muted">No messages found.</p>
              )}
            </div>
          ) : null}
        </div>
      ) : null}
      {isGroupDetailsOpen && selectedGroup ? <GroupDetailsModal group={selectedGroup} onClose={() => setIsGroupDetailsOpen(false)} /> : null}
      <DeleteConversationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConversation}
        userName={activeConversation?.peer?.name || selectedUser?.name || "this user"}
        isLoading={isDeleting}
      />
    </header>
  );
}
