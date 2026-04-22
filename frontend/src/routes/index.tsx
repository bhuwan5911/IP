import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@/store/store";
import { ListingCard } from "@/components/ListingCard";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, BookOpen, Cpu, NotebookPen, Sparkles, ShieldCheck, MessageCircle,
  Users, Star, TrendingUp, Zap, Search, ShoppingBag, HandCoins, Quote, ChevronRight,
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LocalMart — Buy & sell on your campus" },
      { name: "description", content: "Verified college marketplace for books, gadgets and notes. Chat with sellers, rate transactions, find deals near you." },
    ],
  }),
  component: HomePage,
});

const stats = [
  { icon: Users, label: "Active students", value: "12,400+" },
  { icon: ShoppingBag, label: "Items listed", value: "38,900+" },
  { icon: HandCoins, label: "Money saved", value: "₹2.4 Cr" },
  { icon: Star, label: "Average rating", value: "4.8/5" },
];

const steps = [
  { icon: Search, title: "Browse or search", desc: "Filter by category, condition, price and your campus to find exactly what you need." },
  { icon: MessageCircle, title: "Chat with the seller", desc: "Real-time messaging — no email chains, no shady DMs. Just verified students." },
  { icon: HandCoins, title: "Meet on campus & pay", desc: "Inspect the item, hand over cash or UPI, and the seller marks it sold." },
  { icon: Star, title: "Rate the experience", desc: "Leave a review so the next buyer knows they can trust this seller." },
];

const testimonials = [
  { name: "Ananya R.", campus: "IIT Madras", quote: "Sold my old DSLR in two hours. The buyer was three hostels away. Beats OLX by miles.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya" },
  { name: "Vikram S.", campus: "BITS Goa", quote: "Got every textbook for my semester at half price. The notes section is genuinely a cheat code.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram" },
  { name: "Meera K.", campus: "NIT Trichy", quote: "Trust matters. Knowing the person is from my campus changes everything. Real ratings, real people.", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Meera" },
];

const campuses = [
  "IIT Bombay", "IIT Delhi", "IIT Madras", "IIT Kanpur", "IIT Kharagpur",
  "BITS Pilani", "BITS Goa", "NIT Trichy", "NIT Surathkal", "Delhi University",
  "VIT Vellore", "SRM Chennai",
];

const faqs = [
  { q: "Is LocalMart free to use?", a: "Yes, completely free. We don't charge listing fees or commissions. Buyers and sellers settle directly." },
  { q: "How is this safer than OLX or Facebook Marketplace?", a: "Every account is tied to a verified campus profile, and every seller carries a public rating. You're dealing with classmates, not strangers." },
  { q: "What can I sell?", a: "Books, gadgets, electronics, lecture notes, prep material, lab coats, hostel essentials — anything legal and college-relevant." },
  { q: "How do payments work?", a: "Buyer and seller agree on cash or UPI when they meet. We don't hold funds. The seller marks the listing sold once paid." },
  { q: "Can I use this if my college isn't listed?", a: "Yes — just add your campus when you sign up. New campuses unlock automatically as students join." },
];

function HomePage() {
  const { listings } = useStore();
  const available = listings.filter((l) => l.status === "available");
  const featured = available.slice(0, 6);
  const trending = available.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroBg} alt="" width={1920} height={1080} className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20 sm:py-28">
          <div className="max-w-3xl space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>Trusted by students across 50+ campuses</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
              Your campus, <span className="gradient-text">your marketplace.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Buy and sell second-hand books, gadgets and notes with verified students on your campus.
              Real chat, real ratings, real deals.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/listings">
                <Button size="lg" className="gap-2 shadow-glow">
                  Browse listings <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/create">
                <Button size="lg" variant="outline" className="glass">
                  Sell something
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 -mt-8 relative z-10">
        <div className="glass-strong rounded-3xl p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 shadow-card">
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                <Icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold">Shop by category</h2>
          <p className="text-muted-foreground mt-2">Everything a student actually needs, nothing they don't.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: BookOpen, label: "Books", desc: "Textbooks, novels, references", cat: "books" as const },
            { icon: Cpu, label: "Gadgets", desc: "Laptops, phones, accessories", cat: "gadgets" as const },
            { icon: NotebookPen, label: "Notes", desc: "Topper notes, prep material", cat: "notes" as const },
          ].map(({ icon: Icon, label, desc, cat }) => (
            <Link
              key={cat}
              to="/listings"
              search={{ category: cat }}
              className="glass rounded-2xl p-6 hover:shadow-glow transition-all hover:-translate-y-1 group"
            >
              <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-lg">{label}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
              <div className="mt-3 inline-flex items-center text-xs text-primary font-medium">
                Browse <ChevronRight className="h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold">Featured listings</h2>
            <p className="text-muted-foreground">Fresh deals from your fellow students</p>
          </div>
          <Link to="/listings" className="text-sm text-primary hover:underline hidden sm:inline-flex items-center gap-1">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((l) => <ListingCard key={l.id} listing={l} />)}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium mb-4">
            <Zap className="h-3.5 w-3.5 text-primary" /> How it works
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold">Four steps. Zero hassle.</h2>
          <p className="text-muted-foreground mt-2">From scrolling to handshake, we keep it dead simple.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="glass rounded-2xl p-6 relative">
              <div className="absolute -top-3 -left-3 h-10 w-10 rounded-2xl gradient-primary flex items-center justify-center text-primary-foreground font-bold shadow-glow">
                {i + 1}
              </div>
              <Icon className="h-7 w-7 text-primary mt-2 mb-3" />
              <h3 className="font-semibold text-lg">{title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trending now */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="flex items-end justify-between mb-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-7 w-7 text-accent" />
            <div>
              <h2 className="text-3xl font-bold">Trending now</h2>
              <p className="text-muted-foreground">Hot listings other students are eyeing</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trending.map((l) => <ListingCard key={l.id} listing={l} />)}
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Built for students. Trusted by students.</h2>
          <p className="text-muted-foreground mt-2">The features that make LocalMart different.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { icon: ShieldCheck, title: "Verified students only", desc: "Every account is tied to a real student profile. No bots, no scammers." },
            { icon: MessageCircle, title: "Chat in real-time", desc: "Talk to the seller, no middleman, no email chain. Settle details instantly." },
            { icon: Sparkles, title: "Ratings you can trust", desc: "Buyers rate sellers after every successful deal. Reputation is everything." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass rounded-2xl p-6">
              <Icon className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-semibold text-lg">{title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Loved on every campus</h2>
          <p className="text-muted-foreground mt-2">Real students, real deals, real reviews.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="glass rounded-2xl p-6 relative">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/20" />
              <p className="text-sm leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-border">
                <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full ring-2 ring-primary/30" />
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.campus}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Campuses */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <div className="glass-strong rounded-3xl p-8 sm:p-12 shadow-card">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold">Active on these campuses</h2>
            <p className="text-muted-foreground mt-2">Don't see yours? Sign up and your campus is added automatically.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {campuses.map((c) => (
              <span key={c} className="px-4 py-2 rounded-full glass text-sm font-medium">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold">Frequently asked</h2>
          <p className="text-muted-foreground mt-2">The basics, answered.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="glass rounded-2xl p-5 group">
              <summary className="font-semibold cursor-pointer list-none flex items-center justify-between">
                {f.q}
                <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" />
              </summary>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="text-center mt-6">
          <Link to="/faq" className="text-sm text-primary hover:underline">See all FAQs →</Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
        <div className="relative rounded-3xl overflow-hidden gradient-primary p-10 sm:p-16 text-center shadow-glow">
          <div className="absolute inset-0 bg-[radial-gradient(at_30%_30%,oklch(1_0_0/20%)_0,transparent_50%)]" />
          <div className="relative max-w-2xl mx-auto text-primary-foreground space-y-5">
            <h2 className="text-4xl sm:text-5xl font-bold">Ready to clean out your hostel?</h2>
            <p className="text-lg opacity-90">
              Post your first listing in under 60 seconds. Free, forever.
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-2">
              <Link to="/create">
                <Button size="lg" variant="secondary" className="gap-2">
                  Sell something <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
                  Join free
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
