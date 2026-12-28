import { useEffect } from "react";
import { useFriendStore } from "../../store/useFriendStore";
import { useChatStore } from "../../store/useChatStore";
import { Avatar, Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { MessageSquare, UserMinus, Users, MoreVertical } from "lucide-react";
import { AvatarWithOnlineIndicator } from "../chat/AvatarWithOnlineIndicator";
import { useAuthStore } from "../../store/useAuthStore";
import { getInitials } from "../../hooks/useSelectedConversation";

export default function FriendsSidebar() {
  const friends = useFriendStore((state) => state.friends);
  const getFriends = useFriendStore((state) => state.getFriends);
  const removeFriend = useFriendStore((state) => state.removeFriend);
  const mutualCounts = useFriendStore((state) => state.mutualCounts);
  const getMutualCount = useFriendStore((state) => state.getMutualCount);

  const setActiveConversationId = useChatStore((state) => state.setActiveConversationId);
  const onlineUsers = useAuthStore((state) => state.onlineUsers);

  useEffect(() => {
    getFriends();
  }, [getFriends]);

  const handleMessage = (friendId) => {
    setActiveConversationId(friendId);
  };

  return (
    <div className="px-4 pb-4 pt-4">
      <div className="mb-3 flex items-baseline justify-between border-b border-border/70 pb-2">
        <h2 className="text-sm font-semibold text-foreground">Friends</h2>
        {friends.length > 0 ? <span className="text-xs text-muted">{friends.length}</span> : null}
      </div>

      {friends.length === 0 && (
        <div className="rounded-xl border border-dashed border-border px-4 py-6 text-center">
          <Users className="mx-auto mb-2 size-5 text-muted" />
          <p className="text-sm font-medium text-foreground">Your people will show up here</p>
          <p className="mt-1 text-xs text-muted">Find someone in People and start a conversation.</p>
        </div>
      )}

      <ul className="space-y-2">
        {friends.map((f) => (
          <li key={f._id} role="button" tabIndex={0} onClick={() => handleMessage(f._id)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); handleMessage(f._id); } }} className="group flex cursor-pointer select-none items-center justify-between rounded-xl p-2 transition-colors hover:bg-surface-secondary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <div className="flex items-center gap-3 w-full pr-2">
              <AvatarWithOnlineIndicator isOnline={onlineUsers.includes(f._id)}>
                <Avatar className="size-10 shrink-0 cursor-pointer">
                  <Avatar.Image
                    src={f.profilePic || f.avatar || f.imageUrl || f.avatarUrl}
                    alt={f.fullName}
                  />
                  <Avatar.Fallback className="text-sm font-medium">
                    {getInitials(f.fullName)}
                  </Avatar.Fallback>
                </Avatar>
              </AvatarWithOnlineIndicator>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{f.fullName}</p>
                <div
                  className="mt-0.5 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface px-2 py-0.5 text-[10px] text-muted transition-colors hover:text-foreground sm:text-[11px]"
                  onMouseEnter={() => getMutualCount(f._id)}
                  onClick={(e) => {
                    e.stopPropagation();
                    getMutualCount(f._id);
                  }}
                  onKeyDown={(e) => e.stopPropagation()}
                >
                  <Users className="size-3" />
                  {mutualCounts[f._id] != null ? (
                    <span>{mutualCounts[f._id]} mutual{mutualCounts[f._id] !== 1 ? 's' : ''}</span>
                  ) : (
                    <span>Check mutuals</span>
                  )}
                </div>
              </div>
            </div>

            <div
              className="flex items-center gap-1 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity shrink-0"
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
            >
                  <Button isIconOnly size="sm" variant="light" aria-label={`Message ${f.fullName}`} onPress={() => handleMessage(f._id)} className="hidden text-accent sm:flex">
                <MessageSquare className="size-4" />
              </Button>
              <Button isIconOnly size="sm" variant="light" color="danger" onPress={() => removeFriend(f._id)} className="hidden sm:flex">
                <UserMinus className="size-4" />
              </Button>

              <Dropdown placement="bottom-end">
                <DropdownTrigger>
                  <Button isIconOnly size="sm" variant="light" className="sm:hidden text-muted-foreground w-8 min-w-8">
                    <MoreVertical className="size-4" />
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="Friend Actions">
                  <DropdownItem key="message" startContent={<MessageSquare className="size-4" />} onPress={() => handleMessage(f._id)}>
                    Message
                  </DropdownItem>
                  <DropdownItem key="unfriend" className="text-danger" color="danger" startContent={<UserMinus className="size-4" />} onPress={() => removeFriend(f._id)}>
                    Unfriend
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
