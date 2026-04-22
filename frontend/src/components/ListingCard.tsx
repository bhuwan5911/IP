import { Link } from "@tanstack/react-router";
import type { Listing } from "@/store/store";
import { useStore } from "@/store/store";
import { Badge } from "@/components/ui/badge";
import { MapPin, Heart } from "lucide-react";

const conditionColor: Record<Listing["condition"], string> = {
  new: "bg-success/20 text-success-foreground border-success/30",
  good: "bg-primary/15 text-primary border-primary/30",
  fair: "bg-muted text-muted-foreground border-border",
};

export function ListingCard({ listing }: { listing: Listing }) {
  const { getUser, toggleWishlist, isWishlisted, currentUser } = useStore();
  const seller = getUser(listing.sellerId);
  const saved = isWishlisted(listing.id);

  return (
    // Outer wrapper handles relative positioning — button sits ON TOP of the link
    <div className="relative animate-fade-up group">

      {/* The clickable link — full card */}
      <Link
        to="/listing/$listingId"
        params={{ listingId: listing.id }}
        className="block"
      >
        <article className="glass rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <img
              src={listing.images[0]}
              alt={listing.title}
              loading="lazy"
              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {listing.status === "sold" && (
              <div className="absolute inset-0 bg-background/70 backdrop-blur-sm flex items-center justify-center">
                <span className="px-4 py-1.5 rounded-full bg-destructive text-destructive-foreground font-bold text-sm">
                  SOLD
                </span>
              </div>
            )}
            <div className="absolute top-3 left-3">
              <Badge className={`${conditionColor[listing.condition]} capitalize border`}>
                {listing.condition}
              </Badge>
            </div>
          </div>
          <div className="p-4 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold line-clamp-1 group-hover:text-primary transition-colors">
                {listing.title}
              </h3>
              <span className="font-bold text-primary whitespace-nowrap">
                ₹{listing.price.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              <span className="line-clamp-1">{listing.location}</span>
            </div>
            {seller && (
              <div className="flex items-center gap-2 pt-2 border-t border-border">
                <img src={seller.profileImage} alt={seller.name} className="h-6 w-6 rounded-full" />
                <span className="text-xs text-muted-foreground line-clamp-1">{seller.name}</span>
              </div>
            )}
          </div>
        </article>
      </Link>

      {/* Heart button — OUTSIDE the <Link> so <button> is not nested inside <a> */}
      {currentUser && (
        <button
          type="button"
          onClick={() => toggleWishlist(listing.id)}
          className={`absolute top-3 right-3 z-10 h-8 w-8 rounded-full flex items-center justify-center shadow-md transition-all duration-200 ${
            saved
              ? "bg-red-500 text-white scale-110"
              : "bg-background/80 text-muted-foreground hover:text-red-500 hover:bg-background"
          }`}
          title={saved ? "Remove from saved" : "Save this item"}
        >
          <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
        </button>
      )}
    </div>
  );
}
