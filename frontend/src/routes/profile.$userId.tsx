import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useStore } from "@/store/store";
import { ListingCard } from "@/components/ListingCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Star, MapPin, Calendar, Pencil, Check } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/profile/$userId")({
  head: () => ({ meta: [{ title: "Profile — LocalMart" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { userId } = Route.useParams();
  const { getUser, listings, reviews, currentUser, updateProfile, fetchReviews, onlineUsers } = useStore();
  const navigate = useNavigate();
  const user = getUser(userId);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetchReviews(userId);
  }, [userId, fetchReviews]);

  const [draft, setDraft] = useState({ name: user?.name ?? "", campus: user?.campus ?? "", city: user?.city ?? "" });
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  
  const [reviewDraft, setReviewDraft] = useState({ rating: 5, comment: "" });
  const [submittingReview, setSubmittingReview] = useState(false);
  const { addReview } = useStore();

  if (!user) {
    return (
      <div className="mx-auto max-w-md mt-20 glass rounded-2xl p-8 text-center">
        <p>User not found.</p>
        <Link to="/" className="text-primary hover:underline">Go home</Link>
      </div>
    );
  }

  const isMe = currentUser?.id === user.id;
  const userListings = listings.filter((l) => l.sellerId === user.id);
  // Optional chaining if reviews isn't array, but store has it as `[]`. We don't fetch reviews yet dynamically in store, but we can assume we only show UI for new ones or rely on `addReview`.
  const userReviews = reviews?.filter((r) => r.sellerId === user.id) || [];

  const save = async () => {
    const formData = new FormData();
    formData.append("name", draft.name);
    formData.append("campus", draft.campus);
    formData.append("city", draft.city);
    if (avatarFile) formData.append("profilePicture", avatarFile);

    try {
      await updateProfile(formData);
      toast.success("Profile updated");
      setEditing(false);
      setAvatarFile(null);
    } catch (e) {
      toast.error("Failed to update profile");
    }
  };
  
  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return toast.error("Log in to leave a review");
    setSubmittingReview(true);
    try {
      await addReview({ sellerId: user.id, ...reviewDraft });
      toast.success("Review posted!");
      setReviewDraft({ rating: 5, comment: "" });
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to post review");
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
      {/* Header card */}
      <div className="glass-strong rounded-3xl p-6 sm:p-8 shadow-card">
        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
          <div className="relative">
            <img src={avatarFile ? URL.createObjectURL(avatarFile) : user.profileImage} alt={user.name} className="h-24 w-24 rounded-full object-cover ring-4 ring-primary/30" />
            {/* Online indicator */}
            <span className={`absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-background ${
              onlineUsers.includes(user.id) ? "bg-green-400" : "bg-muted-foreground"
            }`} title={onlineUsers.includes(user.id) ? "Online" : "Offline"} />
            {editing && (
              <label className="absolute inset-0 flex items-center justify-center bg-black/50 text-white rounded-full cursor-pointer text-xs opacity-0 hover:opacity-100 transition">
                Upload
                <input type="file" accept="image/*" className="hidden" onChange={(e) => setAvatarFile(e.target.files?.[0] || null)} />
              </label>
            )}
          </div>
          <div className="flex-1 text-center sm:text-left">
            {editing ? (
              <div className="space-y-3 max-w-md">
                <div><Label htmlFor="n">Name</Label><Input id="n" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></div>
                <div className="grid grid-cols-2 gap-2">
                  <div><Label htmlFor="ca">Campus</Label><Input id="ca" value={draft.campus} onChange={(e) => setDraft({ ...draft, campus: e.target.value })} /></div>
                  <div><Label htmlFor="ci">City</Label><Input id="ci" value={draft.city} onChange={(e) => setDraft({ ...draft, city: e.target.value })} /></div>
                </div>
              </div>
            ) : (
              <>
                <h1 className="text-3xl font-bold">{user.name}</h1>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <div className="flex flex-wrap gap-3 mt-3 justify-center sm:justify-start text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {user.campus}, {user.city}</span>
                  <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> Joined {new Date(user.createdAt || Date.now()).toLocaleDateString()}</span>
                </div>
              </>
            )}
            <div className="flex items-center gap-4 mt-4 justify-center sm:justify-start">
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 fill-accent text-accent" />
                <span className="font-bold text-lg">{user.rating || "—"}</span>
                <span className="text-sm text-muted-foreground">({user.totalReviews} reviews)</span>
              </div>
              <span className="text-muted-foreground text-sm">• {userListings.length} listings</span>
            </div>
          </div>
          {isMe && (
            <Button variant="outline" size="sm" onClick={editing ? save : () => setEditing(true)} className="gap-1.5">
              {editing ? <><Check className="h-4 w-4" /> Save</> : <><Pencil className="h-4 w-4" /> Edit</>}
            </Button>
          )}
        </div>
      </div>

      {/* Listings */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Listings</h2>
        {userListings.length === 0 ? (
          <div className="glass rounded-2xl p-10 text-center text-muted-foreground">No listings yet.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {userListings.map((l) => <ListingCard key={l.id} listing={l} />)}
          </div>
        )}
      </section>

      {/* Reviews */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Reviews</h2>
        
        {currentUser && !isMe && (
          <form className="glass rounded-2xl p-5 mb-6 space-y-4" onSubmit={submitReview}>
            <h3 className="font-semibold text-lg">Leave a Review</h3>
            <div className="flex items-center gap-2">
               {[1, 2, 3, 4, 5].map(v => (
                 <button type="button" key={v} onClick={() => setReviewDraft({ ...reviewDraft, rating: v })} className="focus:outline-none">
                   <Star className={`h-6 w-6 ${v <= reviewDraft.rating ? "fill-accent text-accent" : "text-muted-foreground"}`} />
                 </button>
               ))}
            </div>
            <Input required placeholder="Write your experience with this seller..." value={reviewDraft.comment} onChange={(e) => setReviewDraft({ ...reviewDraft, comment: e.target.value })} />
            <Button type="submit" disabled={submittingReview}>Post Review</Button>
          </form>
        )}

        {userReviews.length === 0 ? (
          <div className="glass rounded-2xl p-10 text-center text-muted-foreground">No reviews yet.</div>
        ) : (
          <div className="space-y-3">
            {userReviews.map((r: any) => {
              const reviewer = getUser(r.reviewerId);
              return (
                <div key={r.id || Math.random()} className="glass rounded-2xl p-4 flex gap-3">
                  {reviewer && <img src={reviewer.profileImage} alt="" className="h-10 w-10 rounded-full" />}
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-sm">{reviewer?.name || "User"}</p>
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < r.rating ? "fill-accent text-accent" : "text-muted-foreground"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{r.comment}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
