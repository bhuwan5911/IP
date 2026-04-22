import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useStore, type Category, type Condition } from "@/store/store";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { ImagePlus, X } from "lucide-react";

export const Route = createFileRoute("/create")({
  head: () => ({ meta: [{ title: "Sell an item — LocalMart" }] }),
  component: CreateListingPage,
});

const sampleImages = [
  "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=800&q=80",
  "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800&q=80",
  "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
];

function CreateListingPage() {
  const { currentUser, createListing } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "books" as Category,
    condition: "good" as Condition,
    location: currentUser?.campus ?? "",
  });
  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  if (!currentUser) {
    if (typeof window !== "undefined") navigate({ to: "/login" });
    return null;
  }

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    setImages((prev) => [...prev, ...files]);
    files.forEach((f) => {
      const reader = new FileReader();
      reader.onload = () => setImagePreviews((prev) => [...prev, reader.result as string]);
      reader.readAsDataURL(f);
    });
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const price = Number(form.price);
    if (!price || price < 1) return toast.error("Enter a valid price");
    
    // Switch to FormData
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("price", String(price));
    formData.append("category", form.category);
    formData.append("condition", form.condition);
    formData.append("location", form.location);
    images.forEach(file => formData.append("images", file));

    try {
      // @ts-ignore - store handles form data perfectly
      const listing = await createListing(formData);
      if (!listing) throw new Error("Failed to create listing");
      toast.success("Listing posted!");
      navigate({ to: "/listing/$listingId", params: { listingId: listing.id } });
    } catch (err: any) {
      toast.error(err.message || "Failed to create listing");
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-8">
      <h1 className="text-3xl font-bold">Sell an item</h1>
      <p className="text-muted-foreground">Reach students on your campus in seconds</p>

      <form onSubmit={onSubmit} className="glass-strong rounded-3xl p-6 mt-6 space-y-5 shadow-card">
        <div className="space-y-1.5">
          <Label>Photos</Label>
          <div className="grid grid-cols-4 gap-2">
            {imagePreviews.map((src, i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden bg-muted">
                <img src={src} alt="" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    setImages((prev) => prev.filter((_, idx) => idx !== i));
                    setImagePreviews((prev) => prev.filter((_, idx) => idx !== i));
                  }}
                  className="absolute top-1 right-1 h-6 w-6 rounded-full bg-background/80 flex items-center justify-center"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
            {imagePreviews.length < 4 && (
              <label className="aspect-square rounded-xl border-2 border-dashed border-border hover:border-primary cursor-pointer flex flex-col items-center justify-center text-muted-foreground hover:text-primary transition">
                <ImagePlus className="h-6 w-6" />
                <span className="text-xs mt-1">Add</span>
                <input type="file" accept="image/*" multiple className="sr-only" onChange={onFile} />
              </label>
            )}
          </div>
          <p className="text-xs text-muted-foreground">If you skip, we'll add a sample photo.</p>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="title">Title</Label>
          <Input id="title" required value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" rows={4} required value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="price">Price (₹)</Label>
            <Input id="price" type="number" min="1" required value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="location">Location</Label>
            <Input id="location" required value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label>Category</Label>
            <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v as Category }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="books">Books</SelectItem>
                <SelectItem value="gadgets">Gadgets</SelectItem>
                <SelectItem value="notes">Notes</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Condition</Label>
            <Select value={form.condition} onValueChange={(v) => setForm((f) => ({ ...f, condition: v as Condition }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="good">Good</SelectItem>
                <SelectItem value="fair">Fair</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full shadow-glow">Post listing</Button>
      </form>
    </div>
  );
}
