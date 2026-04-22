import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useStore } from "@/store/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Star, Receipt, ArrowUpRight, ArrowDownLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/transactions")({
  head: () => ({ meta: [{ title: "Transactions — LocalMart" }] }),
  component: TransactionsPage,
});

function TransactionsPage() {
  const store = useStore();
  const { currentUser, reviews, addReview, fetchTransactions, fetchReviews } = store;
  const transactions = store.transactions || [];
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) return;
    fetchTransactions().finally(() => setLoading(false));
  }, [currentUser, fetchTransactions]);

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-md mt-20 glass rounded-2xl p-8 text-center">
        <p>Please log in to view transactions.</p>
        <Link to="/login" className="text-primary hover:underline mt-2 inline-block">Log in</Link>
      </div>
    );
  }

  const mine = [...transactions].sort((a, b) => +new Date(b.date) - +new Date(a.date));

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Receipt className="h-7 w-7 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Transaction History</h1>
          <p className="text-muted-foreground text-sm">{mine.length} total transaction{mine.length !== 1 ? "s" : ""}</p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : mine.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <Receipt className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
          <p className="font-semibold text-lg">No transactions yet</p>
          <p className="text-sm text-muted-foreground mt-1">When you buy or sell items, your receipts appear here.</p>
          <Link to="/listings">
            <Button className="mt-6">Browse Listings</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {mine.map((t) => {
            const isBuyer = t.buyerId === currentUser.id;
            const existingReview = reviews.find(
              (r) => r.sellerId === t.sellerId && r.reviewerId === currentUser.id
            );
            return (
              <TransactionRow
                key={t.id}
                tx={t}
                isBuyer={isBuyer}
                existingReview={existingReview}
                onReview={async (rating, comment) => {
                  try {
                    await addReview({ sellerId: t.sellerId, rating, comment });
                    await fetchReviews(t.sellerId);
                    toast.success("Review submitted!");
                  } catch (err: any) {
                    toast.error(err.response?.data?.message || "Failed to submit review");
                  }
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

interface RowProps {
  tx: {
    id: string;
    listingId: string;
    listingTitle: string;
    listingImage: string;
    sellerId: string;
    sellerName: string;
    buyerId: string;
    buyerName: string;
    price: number;
    status: string;
    date: string;
  };
  isBuyer: boolean;
  existingReview: { rating: number; comment: string } | undefined;
  onReview: (rating: number, comment: string) => Promise<void>;
}

function TransactionRow({ tx, isBuyer, existingReview, onReview }: RowProps) {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!comment.trim()) return;
    setSubmitting(true);
    try {
      await onReview(rating, comment);
      setOpen(false);
      setComment("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="glass rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-4">
        {tx.listingImage ? (
          <img src={tx.listingImage} alt="" className="h-16 w-16 rounded-xl object-cover shrink-0" />
        ) : (
          <div className="h-16 w-16 rounded-xl bg-muted flex items-center justify-center shrink-0">
            <Receipt className="h-6 w-6 text-muted-foreground" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="font-semibold line-clamp-1">{tx.listingTitle}</p>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
            {isBuyer
              ? <><ArrowDownLeft className="h-3.5 w-3.5 text-green-400" /> Bought from <span className="font-medium text-foreground">{tx.sellerName}</span></>
              : <><ArrowUpRight className="h-3.5 w-3.5 text-blue-400" /> Sold to <span className="font-medium text-foreground">{tx.buyerName}</span></>
            }
            <span>•</span>
            <span>{new Date(tx.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="font-bold text-primary text-lg">₹{tx.price.toLocaleString()}</p>
          <span className="text-xs px-2 py-0.5 rounded-full bg-success/20 text-success-foreground font-medium capitalize">
            {tx.status}
          </span>
        </div>
      </div>

      {/* Review section — only buyers can review sellers */}
      {isBuyer && (
        <div className="pt-3 border-t border-border">
          {existingReview ? (
            <div className="flex items-center gap-2 text-sm">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < existingReview.rating ? "fill-accent text-accent" : "text-muted-foreground"}`} />
                ))}
              </div>
              <span className="text-muted-foreground italic">"{existingReview.comment}"</span>
            </div>
          ) : !open ? (
            <Button size="sm" variant="outline" onClick={() => setOpen(true)} className="gap-1.5">
              <Star className="h-3.5 w-3.5" /> Rate seller
            </Button>
          ) : (
            <div className="space-y-3">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button key={i} type="button" onClick={() => setRating(i + 1)} className="focus:outline-none">
                    <Star className={`h-6 w-6 transition-colors ${i < rating ? "fill-accent text-accent" : "text-muted-foreground hover:text-accent"}`} />
                  </button>
                ))}
              </div>
              <Input
                placeholder="How was your experience with this seller?"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={handleSubmit} disabled={submitting || !comment.trim()}>
                  {submitting ? "Submitting..." : "Submit Review"}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
