import { createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — LocalMart" },
      { name: "description", content: "Answers to the most common questions about buying, selling, payments, safety, and accounts on LocalMart." },
    ],
  }),
  component: FaqPage,
});

const sections = [
  {
    title: "Getting started",
    items: [
      { q: "Do I need a college email to sign up?", a: "We recommend it for trust, but any email works. Your campus is shown publicly on your profile, so misrepresenting it usually backfires fast." },
      { q: "Is LocalMart free?", a: "100% free. No listing fees, no commissions, no surprise charges." },
      { q: "How do I add my college if it's not listed?", a: "Just type it in during signup — it's added automatically and other students from the same campus will start seeing your listings." },
    ],
  },
  {
    title: "Buying",
    items: [
      { q: "How do I contact a seller?", a: "Open the listing and hit Chat with seller. You'll start a real-time conversation tied to that specific item." },
      { q: "Can I negotiate price?", a: "Yes. Prices are seller-set, but most are open to friendly negotiation in chat." },
      { q: "What if the item isn't as described?", a: "Always inspect before paying. If a seller is consistently misleading, report them — we review reports within 24 hours." },
    ],
  },
  {
    title: "Selling",
    items: [
      { q: "How long does it take to post a listing?", a: "Under 60 seconds. Title, photo, price, location — done." },
      { q: "How many photos can I add?", a: "Up to 4. The first photo is your cover, so make it your best." },
      { q: "When do I mark something sold?", a: "Right after the buyer pays you. This locks the listing, creates a transaction record, and lets the buyer rate you." },
    ],
  },
  {
    title: "Payments",
    items: [
      { q: "Does LocalMart hold the money?", a: "No. We're an introduction platform. Buyer and seller settle directly, in person, by cash or UPI." },
      { q: "Are there any fees?", a: "None for the core marketplace. Optional paid boosts exist for sellers who want extra visibility." },
      { q: "What about refunds?", a: "Since transactions happen in person, we don't process refunds. Inspect before paying. That's the rule." },
    ],
  },
  {
    title: "Safety & trust",
    items: [
      { q: "How are accounts verified?", a: "Through email signup and ongoing rating activity. Repeat scammers get banned and can't easily come back." },
      { q: "Can I block someone?", a: "Yes — block from any chat. They won't be able to message you again." },
      { q: "Is my personal data safe?", a: "We never sell your data. See our Privacy Policy for the full breakdown." },
    ],
  },
];

function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold">FAQ</h1>
        <p className="text-lg text-muted-foreground mt-2">Everything you might want to ask, answered.</p>
      </header>

      <div className="space-y-10">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-2xl font-bold mb-4">{s.title}</h2>
            <div className="space-y-3">
              {s.items.map((item) => (
                <details key={item.q} className="glass rounded-2xl p-5 group">
                  <summary className="font-semibold cursor-pointer list-none flex items-center justify-between gap-4">
                    <span>{item.q}</span>
                    <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90 shrink-0" />
                  </summary>
                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
