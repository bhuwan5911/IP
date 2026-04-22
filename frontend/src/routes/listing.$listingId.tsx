import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useStore } from "@/store/store";
import type { Listing } from "@/store/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, MessageCircle, CheckCircle2, Trash2, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

export const Route = createFileRoute("/listing/$listingId")({
  head: () => ({ meta: [{ title: "Listing — LocalMart" }] }),
  component: ListingDetailPage,
});

function ListingDetailPage() {
  const { listingId } = Route.useParams();
  const { getListing, getUser, currentUser, onlineUsers, getOrCreateChat, markSold, deleteListing, toggleWishlist, isWishlisted, users } = useStore();
  const navigate = useNavigate();
  const [imgIdx, setImgIdx] = useState(0);
  const [remoteListing, setRemoteListing] = useState<Listing | null>(null);
  const [loadingRemote, setLoadingRemote] = useState(false);

  const localListing = getListing(listingId);
  const listing = localListing || remoteListing;

  // If listing not in store (direct URL access), fetch it
  useEffect(() => {
    if (!localListing && !remoteListing && !loadingRemote) {
      setLoadingRemote(true);
      axios.get(`http://localhost:5000/api/listings/${listingId}`)
        .then(res => {
          const l = res.data;
          setRemoteListing({
            id: l._id,
            sellerId: l.sellerId?._id || l.sellerId || "",
            title: l.title,
            description: l.description,
            price: l.price,
            category: l.category || "other",
            condition: l.condition || "good",
            images: l.images || [],
            location: l.location || "",
            status: l.status || "available",
            createdAt: l.createdAt,
          });
        })
        .catch(() => setRemoteListing(null))
        .finally(() => setLoadingRemote(false));
    }
  }, [listingId, localListing]);

  if (!listing && loadingRemote) {
    return (
      <div className="mx-auto max-w-3xl p-10 text-center glass rounded-2xl mt-10">
        <div className="h-8 w-8 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto" />
        <p className="mt-4 text-muted-foreground">Loading listing...</p>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="mx-auto max-w-3xl p-10 text-center glass rounded-2xl mt-10">
        <p>Listing not found.</p>
        <Link to="/listings" className="text-primary hover:underline">Back to browse</Link>
      </div>
    );
  }

  const seller = getUser(listing.sellerId);
  const isOwner = currentUser?.id === listing.sellerId;
  const isSellerOnline = listing.sellerId ? onlineUsers.includes(listing.sellerId) : false;
  const saved = isWishlisted(listing.id);
  const images = listing.images.length > 0 ? listing.images : ["https://placehold.co/600x400?text=No+Image"];

  const handleChat = async () => {
    if (!currentUser) { toast.error("Please log in to chat"); navigate({ to: "/login" }); return; }
    if (isOwner) return;
    try {
      const chat = await getOrCreateChat(listing.id, currentUser.id);
      navigate({ to: "/chat/$chatId", params: { chatId: chat.id } });
    } catch {
      toast.error("Failed to start chat");
    }
  };

  const handleMarkSold = async () => {
    if (!currentUser) return;
    const buyerEmail = prompt("Enter the buyer's email address:")?.trim();
    if (!buyerEmail) return;
    try {
      const tx = await markSold(listing.id, buyerEmail);
      if (tx) {
        toast.success("Marked as sold! Transaction recorded.");
        navigate({ to: "/transactions" });
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to mark as sold");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this listing?")) return;
    try {
      await deleteListing(listing.id);
      toast.success("Listing deleted");
      navigate({ to: "/listings" });
    } catch {
      toast.error("Failed to delete listing");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <Link to="/listings" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 mb-4">
        ← Back to listings
      </Link>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div className="glass rounded-3xl overflow-hidden shadow-card">
          <div className="relative aspect-square bg-muted">
            <img
              src={images[imgIdx]}
              alt={listing.title}
              className="h-full w-full object-cover"
            />
            {listing.status === "sold" && (
              <div className="absolute inset-0 bg-background/70 backdrop-blur-sm flex items-center justify-center">
                <span className="px-6 py-2 rounded-full bg-destructive text-destructive-foreground font-bold text-xl">SOLD</span>
              </div>
            )}
            {/* Wishlist button */}
            {currentUser && !isOwner && (
              <button
                onClick={() => toggleWishlist(listing.id)}
                className={`absolute top-4 right-4 h-10 w-10 rounded-full flex items-center justify-center shadow-lg transition-all ${
                  saved ? "bg-red-500 text-white scale-110" : "bg-background/80 text-muted-foreground hover:text-red-500"
                }`}
              >
                <Heart className={`h-5 w-5 ${saved ? "fill-current" : ""}`} />
              </button>
            )}
            {/* Arrow navigation if multiple images */}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setImgIdx(i => Math.max(0, i - 1))}
                  disabled={imgIdx === 0}
                  className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-background/70 flex items-center justify-center disabled:opacity-30"
                ><ChevronLeft className="h-4 w-4" /></button>
                <button
                  onClick={() => setImgIdx(i => Math.min(images.length - 1, i + 1))}
                  disabled={imgIdx === images.length - 1}
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-background/70 flex items-center justify-center disabled:opacity-30"
                ><ChevronRight className="h-4 w-4" /></button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {images.map((_, i) => (
                    <button key={i} onClick={() => setImgIdx(i)}
                      className={`h-1.5 rounded-full transition-all ${i === imgIdx ? "w-4 bg-primary" : "w-1.5 bg-white/60"}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div className="flex gap-2 p-3">
              {images.map((src, i) => (
                <button key={i} onClick={() => setImgIdx(i)}
                  className={`h-14 w-14 rounded-lg overflow-hidden border-2 transition ${i === imgIdx ? "border-primary" : "border-transparent"}`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <Badge variant="outline" className="capitalize">{listing.category}</Badge>
              <Badge variant="outline" className="capitalize">{listing.condition}</Badge>
              {listing.status === "sold" && <Badge className="bg-destructive text-destructive-foreground">SOLD</Badge>}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold">{listing.title}</h1>
            <p className="text-3xl font-bold gradient-text mt-2">₹{listing.price.toLocaleString()}</p>
          </div>

          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            {listing.location}
          </div>

          <p className="text-foreground/90 leading-relaxed">{listing.description}</p>

          {/* Seller card */}
          {seller ? (
            <Link
              to="/profile/$userId"
              params={{ userId: seller.id }}
              className="glass rounded-2xl p-4 flex items-center gap-3 hover:shadow-card transition"
            >
              <div className="relative">
                <img src={seller.profileImage} alt={seller.name} className="h-12 w-12 rounded-full ring-2 ring-primary/30" />
                <span className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-background ${isSellerOnline ? "bg-green-400" : "bg-muted-foreground"}`} />
              </div>
              <div className="flex-1">
                <p className="font-semibold">{seller.name}</p>
                <p className="text-xs text-muted-foreground">
                  {seller.campus} • {seller.city} •{" "}
                  <span className={isSellerOnline ? "text-green-400" : "text-muted-foreground"}>
                    {isSellerOnline ? "Online now" : "Offline"}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span className="font-semibold">{seller.rating || "—"}</span>
                <span className="text-muted-foreground text-xs">({seller.totalReviews})</span>
              </div>
            </Link>
          ) : (
            <div className="glass rounded-2xl p-4 text-sm text-muted-foreground">Seller info unavailable</div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-3 pt-2">
            {!isOwner && listing.status === "available" && (
              <Button size="lg" onClick={handleChat} className="gap-2 shadow-glow">
                <MessageCircle className="h-4 w-4" /> Chat with seller
              </Button>
            )}
            {isOwner && listing.status === "available" && (
              <>
                <Button size="lg" variant="default" onClick={handleMarkSold} className="gap-2">
                  <CheckCircle2 className="h-4 w-4" /> Mark as Sold
                </Button>
                <Button size="lg" variant="outline" onClick={handleDelete} className="gap-2">
                  <Trash2 className="h-4 w-4" /> Delete
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
