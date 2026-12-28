import { memo } from "react";
import { Avatar } from "@heroui/react";
import { Trash2Icon, UsersRoundIcon } from "lucide-react";
import { useLongPress } from "../../hooks/useLongPress";
import { formatMessageTime } from "../../lib/utils";
import { getOptimizedMediaUrl } from "../../lib/imagekit";
import { AvatarWithOnlineIndicator } from "./AvatarWithOnlineIndicator";

function getLastMessagePreview(message) {
  if (!message) return "Start a conversation";
  if (message.deletedAt) return "Message removed";
  if (message.text) return message.text;
  if (message.poll) return "Poll";
  if (message.image) return "Photo";
  if (message.video) return "Video";
  if (message.audio) return "Voice message";
  return "Shared a message";
}

export const ConversationRow = memo(function ConversationRow({
  user,
  selected,
  onSelect,
  onDelete,
}) {
  const longPress = useLongPress(
    () => onDelete?.(user),
    onSelect,
    { delay: 750, moveThreshold: 10 },
  );

  const avatarSrc = getOptimizedMediaUrl(
    user.avatarUrl || user.profilePic || user.avatar || user.imageUrl,
    "avatar",
  );
  const createdAt = user.lastMessage?.createdAt;
  const timeLabel = createdAt ? formatMessageTime(createdAt) : "";

  return (
    <div className={`group relative flex items-center rounded-[10px] transition-colors ${selected ? "bg-accent-soft" : "hover:bg-background"}`}>
      <button
        type="button"
        {...longPress.handlers}
        aria-current={selected ? "true" : undefined}
        className="flex min-w-0 flex-1 items-center gap-3 rounded-[10px] px-3 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
      >
        <AvatarWithOnlineIndicator isOnline={!user.isGroup && user.isOnline} dotClassName="size-[10px]">
          <Avatar className="size-11 shrink-0">
            <Avatar.Image alt={user.name} src={avatarSrc} />
            <Avatar.Fallback className="bg-surface-secondary text-xs font-semibold text-foreground">
              {user.isGroup ? <UsersRoundIcon className="size-4" aria-hidden /> : user.initials}
            </Avatar.Fallback>
          </Avatar>
        </AvatarWithOnlineIndicator>

        <span className="min-w-0 flex-1">
          <span className="flex min-w-0 items-center justify-between gap-2">
            <span className="truncate text-[13px] font-semibold leading-5">{user.name}</span>
            <span className={`shrink-0 text-[10px] tabular-nums ${user.unreadCount ? "font-semibold text-accent" : "text-muted"}`}>
              {timeLabel}
            </span>
          </span>
          <span className="mt-0.5 flex min-w-0 items-center justify-between gap-2">
            <span className="truncate text-xs text-muted">{getLastMessagePreview(user.lastMessage)}</span>
            {user.unreadCount > 0 ? (
              <span className="flex min-w-5 shrink-0 items-center justify-center rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-accent-foreground">
                {user.unreadCount > 99 ? "99+" : user.unreadCount}
              </span>
            ) : null}
          </span>
        </span>
      </button>

      <button
        type="button"
        aria-label={user.isGroup ? "Clear group conversation" : "Clear conversation"}
        title={user.isGroup ? "Clear group conversation" : "Clear conversation"}
        className="mr-2 flex size-8 shrink-0 items-center justify-center rounded-md text-muted opacity-0 transition hover:bg-danger/10 hover:text-danger focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-danger group-hover:opacity-100 max-sm:opacity-100"
        onClick={() => onDelete?.(user)}
      >
        <Trash2Icon className="size-3.5" aria-hidden />
      </button>
    </div>
  );
});
