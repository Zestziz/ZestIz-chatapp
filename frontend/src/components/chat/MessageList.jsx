import { useEffect } from "react";
import useScrollToBottom from "../../hooks/useScrollToBottom";
import { MessageBubble } from "./MessageBubble";
import { NoConversationPlaceholder } from "./NoConversationPlaceholder";
import { useSelectedConversation } from "../../hooks/useSelectedConversation";
import { useChatStore } from "../../store/useChatStore";

function navigateToMessage(messagesScrollRef, messageId) {
  const messageElement = messagesScrollRef.current?.querySelector(
    `[data-message-id="${messageId}"]`,
  );
  if (!messageElement) return;

  messageElement.scrollIntoView({ behavior: "smooth", block: "center" });
  messageElement.classList.add("ring-2", "ring-accent/60");
  window.setTimeout(() => messageElement.classList.remove("ring-2", "ring-accent/60"), 1200);
}

export function MessageList() {
  const { activeConversation, activeConversationId } = useSelectedConversation();
  const isTyping = useChatStore((state) => activeConversationId?.startsWith("group:")
    ? Object.values(state.typingUsers).some(Boolean)
    : activeConversationId ? !!state.typingUsers[activeConversationId] : false);
  const markMessagesRead = useChatStore((state) => state.markMessagesRead);
  const setReplyingTo = useChatStore((state) => state.setReplyingTo);
  const searchTargetMessageId = useChatStore((state) => state.searchTargetMessageId);
  const setSearchTargetMessageId = useChatStore((state) => state.setSearchTargetMessageId);

  const lastMessageId = activeConversation?.messages.at(-1)?.id;
  const messagesScrollRef = useScrollToBottom(activeConversationId, lastMessageId);

  useEffect(() => {
    if (activeConversationId && lastMessageId) {
      markMessagesRead(activeConversationId);
    }
  }, [activeConversationId, lastMessageId, markMessagesRead]);

  useEffect(() => {
    if (!searchTargetMessageId) return;
    navigateToMessage(messagesScrollRef, searchTargetMessageId);
    setSearchTargetMessageId(null);
  }, [searchTargetMessageId, lastMessageId, messagesScrollRef, setSearchTargetMessageId]);

  useEffect(() => {
    if (isTyping && messagesScrollRef.current) {
      messagesScrollRef.current.scrollTop = messagesScrollRef.current.scrollHeight;
    }
  }, [isTyping, messagesScrollRef]);

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      {activeConversation ? (
        <div
          ref={messagesScrollRef}
          className="zestiz-message-scroll flex min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto bg-background px-3 py-5 sm:px-6 sm:py-6"
        >
          <div className="mx-auto flex w-full max-w-[860px] flex-1 flex-col gap-2">
            <div className="mb-3 flex justify-center">
              <span className="rounded-full border border-border bg-surface px-3 py-1 text-[10px] font-medium text-muted">Today</span>
            </div>
            {activeConversation.messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                onReply={() => setReplyingTo(message)}
                onNavigateToReply={navigateToMessage}
              />
            ))}
            {isTyping && (
              <div className="flex w-full justify-start pt-1">
                <div className="flex items-center gap-1.5 rounded-[14px] rounded-bl-[4px] border border-border bg-surface px-3.5 py-3 text-muted">
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.3s]"></span>
                    <span className="size-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.15s]"></span>
                    <span className="size-1.5 animate-bounce rounded-full bg-current"></span>
                  </div>
                  <span className="ml-1 text-xs font-medium">{activeConversation.peer.name} is typing</span>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <NoConversationPlaceholder />
      )}
    </div>
  );
}
