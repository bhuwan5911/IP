import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Heart, Target, Users, Sparkles, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — LocalMart" },
      { name: "description", content: "LocalMart was built by students, for students. Learn the story behind the trusted college campus marketplace." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-16 space-y-16">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium">
          <Heart className="h-3.5 w-3.5 text-primary" /> Our story
        </div>
        <h1 className="text-5xl font-bold">Built by students, for students.</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          LocalMart started as a WhatsApp group in a single hostel. It grew into the marketplace we wished we had.
        </p>
      </header>

      <section className="glass-strong rounded-3xl p-8 sm:p-10 shadow-card space-y-4">
        <h2 className="text-2xl font-bold">The problem we kept hitting</h2>
        <p className="text-muted-foreground leading-relaxed">
          Every semester ended the same way. Stacks of textbooks gathering dust. Gadgets we'd outgrown.
          Calculators, lab coats, drafting kits — useful to someone, useless to us. Selling on OLX meant
          haggling with strangers across the city. WhatsApp groups were chaos. Facebook Marketplace? Dead.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Meanwhile, juniors were spending real money on the exact things we were trying to give away. The
          inefficiency hurt. So we fixed it.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { icon: Target, title: "Our mission", desc: "Make second-hand the first choice on every campus in the country." },
          { icon: Users, title: "Our community", desc: "12,400+ verified students across 50+ colleges trade here every month." },
          { icon: Sparkles, title: "Our promise", desc: "We will never charge a commission. We will never sell your data." },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="glass rounded-2xl p-6">
            <Icon className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold text-lg">{title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{desc}</p>
          </div>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center">The team</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {[
            { name: "Aarav M.", role: "Co-founder", seed: "Aarav" },
            { name: "Priya S.", role: "Design", seed: "Priya" },
            { name: "Rohan V.", role: "Engineering", seed: "Rohan" },
            { name: "Sara K.", role: "Community", seed: "Sara" },
          ].map((p) => (
            <div key={p.name} className="glass rounded-2xl p-5 text-center">
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${p.seed}`}
                alt={p.name}
                className="h-20 w-20 rounded-full mx-auto ring-2 ring-primary/30"
              />
              <p className="font-semibold mt-3">{p.name}</p>
              <p className="text-xs text-muted-foreground">{p.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl gradient-primary p-10 text-center text-primary-foreground shadow-glow">
        <h2 className="text-3xl font-bold">Want to bring LocalMart to your campus?</h2>
        <p className="opacity-90 mt-2 max-w-xl mx-auto">We're always looking for student ambassadors. Drop us a line.</p>
        <Link to="/contact" className="inline-block mt-5">
          <Button size="lg" variant="secondary" className="gap-2">Get in touch <ArrowRight className="h-4 w-4" /></Button>
        </Link>
      </section>
    </div>
  );
}
