import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@/store/store";
import { MessageCircle } from "lucide-react";

export const Route = createFileRoute("/chats")({
  head: () => ({ meta: [{ title: "Your chats — LocalMart" }] }),
  component: ChatsPage,
});

const FALLBACK_IMG = "https://api.dicebear.com/7.x/avataaars/svg?seed=unknown";

function ChatsPage() {
  const { chats, currentUser, getListing, getUser } = useStore();

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-md mt-20 glass rounded-2xl p-8 text-center">
        <p>Please log in to view your chats.</p>
        <Link to="/login" className="text-primary hover:underline">Log in</Link>
      </div>
    );
  }

  const myChats = chats.filter((c) => c.buyerId === currentUser.id || c.sellerId === currentUser.id);

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
      <h1 className="text-3xl font-bold mb-6">Your conversations</h1>

      {myChats.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <MessageCircle className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
          <p className="font-semibold">No chats yet</p>
          <p className="text-sm text-muted-foreground">Start chatting from any listing.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {myChats.map((c) => {
            // Use fallbacks so chats are NEVER silently hidden
            const listing = getListing(c.listingId);
            const otherId = c.buyerId === currentUser.id ? c.sellerId : c.buyerId;
            const other = getUser(otherId);
            const last = c.messages[c.messages.length - 1];

            const listingTitle = listing?.title ?? "Item";
            const listingImg = listing?.images?.[0] ?? FALLBACK_IMG;
            const otherName = other?.name ?? "User";

            return (
              <Link
                key={c.id}
                to="/chat/$chatId"
                params={{ chatId: c.id }}
                className="glass rounded-2xl p-4 flex items-center gap-3 hover:shadow-card transition"
              >
                <img
                  src={listingImg}
                  alt=""
                  className="h-14 w-14 rounded-xl object-cover bg-muted"
                  onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_IMG; }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold line-clamp-1">{listingTitle}</p>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{otherName}</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {last ? last.text : "No messages yet"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
