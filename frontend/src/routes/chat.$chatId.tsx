import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useStore } from "@/store/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

export const Route = createFileRoute("/chat/$chatId")({
  head: () => ({ meta: [{ title: "Chat — LocalMart" }] }),
  component: ChatPage,
});

function ChatPage() {
  const { chatId } = Route.useParams();
  const { chats, currentUser, getListing, getUser, sendMessage, sendTyping, typingUsers, onlineUsers, clearUnread } = useStore();
  const [text, setText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const chat = chats.find((c) => c.id === chatId);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [chat?.messages.length]);

  // Mark this chat's messages as read when we're viewing
  useEffect(() => {
    if (chat) clearUnread(chat.id);
  }, [chat?.id, clearUnread]);

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-md mt-20 glass rounded-2xl p-8 text-center">
        <p>Please log in.</p>
        <Link to="/login" className="text-primary hover:underline">Log in</Link>
      </div>
    );
  }

  if (!chat) {
    return (
      <div className="mx-auto max-w-md mt-20 glass rounded-2xl p-8 text-center">
        <p>Chat not found.</p>
        <Link to="/chats" className="text-primary hover:underline">Back to chats</Link>
      </div>
    );
  }

  const listing = getListing(chat.listingId);
  const otherId = chat.buyerId === currentUser.id ? chat.sellerId : chat.buyerId;
  const other = getUser(otherId);
  const isOtherOnline = otherId ? onlineUsers.includes(otherId) : false;

  // Typing: check if anyone else (not me) is typing in this room
  const typersInRoom = (typingUsers[chat.id] || []).filter(id => id !== currentUser.id);
  const isOtherTyping = typersInRoom.length > 0;

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    sendTyping(chat.id, true);
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => sendTyping(chat.id, false), 1500);
  };

  const onSend = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendTyping(chat.id, false);
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    sendMessage(chat.id, text.trim());
    setText("");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-6 h-[calc(100vh-4rem)] flex flex-col">
      <Link to="/chats" className="text-sm text-muted-foreground hover:text-foreground mb-3">← All chats</Link>

      {/* Listing pill */}
      {listing && (
        <Link
          to="/listing/$listingId"
          params={{ listingId: listing.id }}
          className="glass rounded-2xl p-3 flex items-center gap-3 mb-3 hover:shadow-card transition"
        >
          <img src={listing.images[0]} alt="" className="h-12 w-12 rounded-lg object-cover" />
          <div className="flex-1 min-w-0">
            <p className="font-semibold line-clamp-1">{listing.title}</p>
            <p className="text-sm text-primary font-bold">₹{listing.price.toLocaleString()}</p>
          </div>
          {other && (
            <div className="flex items-center gap-2">
              <div className="relative">
                <img src={other.profileImage} alt="" className="h-8 w-8 rounded-full" />
                {/* Online indicator */}
                <span className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-background ${
                  isOtherOnline ? "bg-green-400" : "bg-muted-foreground"
                }`} />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium">{other.name}</p>
                <p className={`text-xs ${isOtherOnline ? "text-green-400" : "text-muted-foreground"}`}>
                  {isOtherOnline ? "Online" : "Offline"}
                </p>
              </div>
            </div>
          )}
        </Link>
      )}

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 glass rounded-2xl p-4 overflow-y-auto space-y-2">
        {chat.messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
            Say hi — start the conversation
          </div>
        ) : (
          chat.messages.map((m) => {
            const mine = m.sender === currentUser.id;
            return (
              <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${
                    mine ? "gradient-primary text-primary-foreground rounded-br-sm" : "bg-secondary rounded-bl-sm"
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words">{m.text}</p>
                  <p className={`text-[10px] mt-0.5 ${mine ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {new Date(m.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            );
          })
        )}

        {/* Typing Indicator */}
        {isOtherTyping && (
          <div className="flex justify-start">
            <div className="bg-secondary rounded-2xl rounded-bl-sm px-4 py-2.5 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:0ms]" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:150ms]" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={onSend} className="mt-3 flex gap-2">
        <Input
          placeholder="Type a message…"
          value={text}
          onChange={handleTextChange}
          className="glass"
        />
        <Button type="submit" size="icon" className="shadow-glow shrink-0">
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
