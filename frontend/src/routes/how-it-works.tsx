import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { UserPlus, Search, MessageCircle, HandCoins, Star, ShieldCheck, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — LocalMart" },
      { name: "description", content: "Sign up, browse, chat, meet, pay, rate. The simple flow that powers every LocalMart deal." },
    ],
  }),
  component: HowPage,
});

const buyerSteps = [
  { icon: UserPlus, title: "Create your account", desc: "Sign up with your college email and add your campus. Takes under a minute." },
  { icon: Search, title: "Find what you need", desc: "Browse listings or search. Filter by category, condition, price and your campus." },
  { icon: MessageCircle, title: "Chat with the seller", desc: "Real-time chat lets you ask questions, negotiate price, and arrange a meet." },
  { icon: HandCoins, title: "Meet & pay on campus", desc: "Inspect the item in person. Pay by cash or UPI. No platform fees, ever." },
  { icon: Star, title: "Rate the seller", desc: "Leave a 1–5 star rating with a comment so the next buyer knows what to expect." },
];

const sellerSteps = [
  { icon: UserPlus, title: "Sign up & verify", desc: "Same account works for buying and selling. One sign-up, full access." },
  { icon: Search, title: "Post your listing", desc: "Snap a few photos, write a quick description, set a price. Done in 60 seconds." },
  { icon: MessageCircle, title: "Reply to buyers", desc: "Get notified the moment someone messages. Reply, negotiate, schedule a meet." },
  { icon: HandCoins, title: "Hand over the item", desc: "Meet on campus, accept payment, and mark your listing as sold." },
  { icon: ShieldCheck, title: "Build your rep", desc: "Each successful sale boosts your seller rating. Trust compounds." },
];

function HowPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-16">
      <header className="text-center space-y-4">
        <h1 className="text-5xl font-bold">How LocalMart works</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Whether you're buying that overpriced textbook or finally clearing your hostel shelf, here's the flow.
        </p>
      </header>

      <section>
        <h2 className="text-3xl font-bold mb-6">For buyers</h2>
        <div className="space-y-4">
          {buyerSteps.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="glass rounded-2xl p-5 flex items-start gap-4">
              <div className="h-12 w-12 rounded-2xl gradient-primary flex items-center justify-center shrink-0 shadow-glow">
                <span className="font-bold text-primary-foreground">{i + 1}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold text-lg">{title}</h3>
                </div>
                <p className="text-muted-foreground mt-1">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-6">For sellers</h2>
        <div className="space-y-4">
          {sellerSteps.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="glass rounded-2xl p-5 flex items-start gap-4">
              <div className="h-12 w-12 rounded-2xl bg-accent flex items-center justify-center shrink-0 shadow-glow">
                <span className="font-bold text-accent-foreground">{i + 1}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold text-lg">{title}</h3>
                </div>
                <p className="text-muted-foreground mt-1">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl gradient-primary p-10 text-center text-primary-foreground shadow-glow">
        <h2 className="text-3xl font-bold">Ready to start?</h2>
        <div className="flex justify-center gap-3 mt-5">
          <Link to="/listings"><Button size="lg" variant="secondary" className="gap-2">Browse <ArrowRight className="h-4 w-4" /></Button></Link>
          <Link to="/create"><Button size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">Sell now</Button></Link>
        </div>
      </section>
    </div>
  );
}
