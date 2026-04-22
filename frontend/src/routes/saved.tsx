import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@/store/store";
import { ListingCard } from "@/components/ListingCard";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/saved")({
  head: () => ({ meta: [{ title: "Saved Items — LocalMart" }] }),
  component: SavedPage,
});

function SavedPage() {
  const { wishlist, listings, currentUser } = useStore();

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-md mt-20 glass rounded-2xl p-8 text-center">
        <p>Please log in to see saved items.</p>
        <Link to="/login" className="text-primary hover:underline">Log in</Link>
      </div>
    );
  }

  const saved = listings.filter((l) => wishlist.includes(l.id));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Heart className="h-7 w-7 fill-red-500 text-red-500" />
        <div>
          <h1 className="text-3xl font-bold">Saved Items</h1>
          <p className="text-muted-foreground">{saved.length} item{saved.length !== 1 ? "s" : ""} saved</p>
        </div>
      </div>

      {saved.length === 0 ? (
        <div className="glass rounded-2xl p-16 text-center">
          <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-lg font-semibold">No saved items yet</p>
          <p className="text-muted-foreground text-sm mt-1">
            Tap the{" "}
            <Heart className="h-4 w-4 inline text-red-400 fill-red-400" />{" "}
            on any listing to save it here.
          </p>
          <Link to="/listings" className="inline-block mt-6 text-primary font-medium hover:underline">
            Browse listings →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {saved.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
