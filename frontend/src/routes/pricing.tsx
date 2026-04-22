import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Check, X, Sparkles } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — LocalMart" },
      { name: "description", content: "LocalMart is free for students. Forever. No commissions, no listing fees." },
    ],
  }),
  component: PricingPage,
});

const plans = [
  {
    name: "Student",
    price: "Free",
    sub: "forever",
    desc: "Everything a student needs to buy and sell on campus.",
    cta: "Sign up free",
    highlight: true,
    features: [
      { ok: true, text: "Unlimited listings" },
      { ok: true, text: "Real-time chat with buyers and sellers" },
      { ok: true, text: "Up to 4 photos per listing" },
      { ok: true, text: "Public ratings and reviews" },
      { ok: true, text: "Campus-based filtering" },
      { ok: false, text: "Featured listing slot" },
    ],
  },
  {
    name: "Boost",
    price: "₹49",
    sub: "per featured listing",
    desc: "For when you really need to move that gadget fast.",
    cta: "Coming soon",
    highlight: false,
    features: [
      { ok: true, text: "Everything in Student" },
      { ok: true, text: "Featured slot on the homepage for 7 days" },
      { ok: true, text: "Top placement in search results" },
      { ok: true, text: "“Boosted” badge on your listing" },
      { ok: true, text: "Priority chat replies" },
      { ok: true, text: "Re-boost anytime" },
    ],
  },
  {
    name: "Campus partner",
    price: "Custom",
    sub: "for college societies & clubs",
    desc: "Run swap drives, fundraisers, or sustainability events.",
    cta: "Contact us",
    highlight: false,
    features: [
      { ok: true, text: "Branded campus landing page" },
      { ok: true, text: "Bulk listing tools" },
      { ok: true, text: "Event-mode (book swap weekends)" },
      { ok: true, text: "Analytics dashboard" },
      { ok: true, text: "Dedicated support" },
      { ok: true, text: "Co-marketing collaboration" },
    ],
  },
];

function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-12">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium">
          <Sparkles className="h-3.5 w-3.5 text-primary" /> Honest pricing
        </div>
        <h1 className="text-5xl font-bold">Free for students. <span className="gradient-text">Always.</span></h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Optional paid boosts exist for power-sellers, but the core marketplace is and will remain free.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`rounded-3xl p-7 shadow-card relative ${
              p.highlight ? "glass-strong ring-2 ring-primary shadow-glow" : "glass"
            }`}
          >
            {p.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full gradient-primary text-primary-foreground text-xs font-semibold shadow-glow">
                Most popular
              </span>
            )}
            <h3 className="text-xl font-bold">{p.name}</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-bold">{p.price}</span>
              <span className="text-sm text-muted-foreground">/ {p.sub}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-2">{p.desc}</p>
            <ul className="mt-5 space-y-2.5">
              {p.features.map((f) => (
                <li key={f.text} className="flex items-start gap-2 text-sm">
                  {f.ok ? <Check className="h-4 w-4 text-success mt-0.5 shrink-0" /> : <X className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />}
                  <span className={f.ok ? "" : "text-muted-foreground line-through"}>{f.text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              {p.highlight ? (
                <Link to="/register"><Button className="w-full shadow-glow">{p.cta}</Button></Link>
              ) : (
                <Button variant="outline" className="w-full" disabled={p.cta === "Coming soon"}>{p.cta}</Button>
              )}
            </div>
          </div>
        ))}
      </section>

      <section className="text-center text-sm text-muted-foreground">
        Questions about pricing? <Link to="/contact" className="text-primary hover:underline">Talk to us</Link>.
      </section>
    </div>
  );
}
