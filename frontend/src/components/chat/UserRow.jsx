import { memo } from "react";
import { Avatar } from "@heroui/react";
import { CheckIcon, Clock3Icon, UserMinusIcon, UserPlusIcon, XIcon } from "lucide-react";
import { AvatarWithOnlineIndicator } from "./AvatarWithOnlineIndicator";
import { useFriendStore } from "../../store/useFriendStore";
import { getOptimizedMediaUrl } from "../../lib/imagekit";

const actionClassName = "inline-flex min-h-8 shrink-0 items-center justify-center gap-1.5 rounded-[8px] border border-border bg-surface px-2.5 text-[11px] font-semibold text-foreground transition hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export const UserRow = memo(function UserRow({ user, selected, onSelect, onProfile }) {
  const friends = useFriendStore((state) => state.friends);
  const incomingRequests = useFriendStore((state) => state.incomingRequests);
  const outgoingRequests = useFriendStore((state) => state.outgoingRequests);

  const sendFriendRequest = useFriendStore((state) => state.sendFriendRequest);
  const acceptRequest = useFriendStore((state) => state.acceptRequest);
  const rejectRequest = useFriendStore((state) => state.rejectRequest);
  const cancelRequest = useFriendStore((state) => state.cancelRequest);
  const removeFriend = useFriendStore((state) => state.removeFriend);

  const userId = user.id || user._id;
  const isFriend = friends.some((friend) => (friend._id || friend.id) === userId);
  const isPendingOutgoing = outgoingRequests.some((request) => (request.receiver._id || request.receiver.id) === userId);
  const incomingRequest = incomingRequests.find((request) => (request.sender._id || request.sender.id) === userId);
  const avatarSrc = getOptimizedMediaUrl(user.profilePic || user.avatar || user.avatarUrl || user.imageUrl, "avatar");

  return (
    <div className={`group flex items-center gap-2 rounded-[10px] px-3 py-2.5 transition-colors ${selected ? "bg-accent-soft" : "hover:bg-background"}`}>
      <button
        type="button"
        className="shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-label={`Open profile for ${user.name}`}
        onClick={onProfile}
      >
        <AvatarWithOnlineIndicator isOnline={user.isOnline ?? false} dotClassName="size-[10px]">
          <Avatar className="size-10">
            <Avatar.Image alt={user.name} src={avatarSrc} />
            <Avatar.Fallback className="bg-surface-secondary text-xs font-semibold text-foreground">{user.initials}</Avatar.Fallback>
          </Avatar>
        </AvatarWithOnlineIndicator>
      </button>

      <button
        type="button"
        onClick={onSelect}
        aria-current={selected ? "true" : undefined}
        className="min-w-0 flex-1 rounded-md py-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span className="block truncate text-[13px] font-semibold">{user.name}</span>
        {user.username ? <span className="mt-0.5 block truncate text-[11px] text-muted">@{user.username}</span> : <span className="mt-0.5 block text-[11px] text-muted">{user.isOnline ? "Online now" : "Open conversation"}</span>}
      </button>

      {isFriend ? (
        <button type="button" className={actionClassName} aria-label={`Remove ${user.name} from friends`} onClick={() => removeFriend(userId)}>
          <UserMinusIcon className="size-3.5" aria-hidden />
          Friend
        </button>
      ) : incomingRequest ? (
        <div className="flex shrink-0 items-center gap-1">
          <button type="button" className="flex size-8 items-center justify-center rounded-[8px] bg-accent text-accent-foreground transition hover:bg-accent/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" aria-label={`Accept ${user.name}'s request`} onClick={() => acceptRequest(userId)}>
            <CheckIcon className="size-4" aria-hidden />
          </button>
          <button type="button" className="flex size-8 items-center justify-center rounded-[8px] border border-border text-muted transition hover:bg-danger/10 hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger" aria-label={`Decline ${user.name}'s request`} onClick={() => rejectRequest(userId)}>
            <XIcon className="size-4" aria-hidden />
          </button>
        </div>
      ) : isPendingOutgoing ? (
        <button type="button" className={actionClassName} onClick={() => cancelRequest(userId)}>
          <Clock3Icon className="size-3.5" aria-hidden />
          Sent
        </button>
      ) : (
        <button type="button" className={`${actionClassName} border-accent/20 text-accent hover:bg-accent-soft`} onClick={() => sendFriendRequest(userId)}>
          <UserPlusIcon className="size-3.5" aria-hidden />
          Add
        </button>
      )}
    </div>
  );
});
