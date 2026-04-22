import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Eye, Users, AlertTriangle, MessageCircle, MapPin, Lock, Flag } from "lucide-react";

export const Route = createFileRoute("/safety")({
  head: () => ({
    meta: [
      { title: "Safety — LocalMart" },
      { name: "description", content: "Tips and ground rules to keep every transaction on LocalMart safe and respectful." },
    ],
  }),
  component: SafetyPage,
});

const tips = [
  { icon: MapPin, title: "Meet in public spaces on campus", desc: "Library lobby, cafeteria, hostel reception. Daylight is your friend." },
  { icon: Eye, title: "Inspect before you pay", desc: "Power on the laptop, flip through the textbook, check the headphones. No surprises." },
  { icon: MessageCircle, title: "Keep chats on the platform", desc: "If a buyer or seller asks to move to another channel, that's a red flag." },
  { icon: Users, title: "Bring a friend for big-ticket items", desc: "For anything over ₹10,000, take a friend along to the meet." },
  { icon: Lock, title: "Use UPI or cash only", desc: "Never share OTPs, bank details, or pay through suspicious links." },
  { icon: Flag, title: "Report what feels off", desc: "If something seems wrong, report the user. Our team reviews every report within 24 hours." },
];

function SafetyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-16 space-y-12">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium">
          <ShieldCheck className="h-3.5 w-3.5 text-success" /> Safety first
        </div>
        <h1 className="text-5xl font-bold">Stay safe. Trade smart.</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Verified accounts and public ratings get you 90% of the way. These tips cover the rest.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {tips.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="glass rounded-2xl p-6">
            <Icon className="h-7 w-7 text-primary mb-3" />
            <h3 className="font-semibold text-lg">{title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{desc}</p>
          </div>
        ))}
      </section>

      <section className="glass-strong rounded-3xl p-8 shadow-card border-l-4 border-destructive">
        <div className="flex items-start gap-4">
          <AlertTriangle className="h-8 w-8 text-destructive shrink-0 mt-1" />
          <div>
            <h2 className="text-2xl font-bold">Red flags to watch for</h2>
            <ul className="mt-3 space-y-2 text-muted-foreground text-sm list-disc list-inside">
              <li>Seller refuses to meet in person and insists on shipping with prepayment.</li>
              <li>Price is dramatically lower than market value — if it's too good to be true, it usually is.</li>
              <li>Account was created days ago with zero ratings and is selling expensive electronics.</li>
              <li>Anyone asking for OTPs, UPI PIN, card details, or bank credentials.</li>
              <li>Pressure tactics: "decide in 5 minutes or I sell to someone else."</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="rounded-3xl gradient-primary p-10 text-center text-primary-foreground shadow-glow">
        <h2 className="text-3xl font-bold">Something feel off?</h2>
        <p className="opacity-90 mt-2">Report a user or listing and we'll investigate within 24 hours.</p>
        <a href="mailto:safety@localmart.app" className="inline-block mt-5 px-6 py-3 rounded-lg bg-primary-foreground text-primary font-medium hover:opacity-90 transition">
          safety@localmart.app
        </a>
      </section>
    </div>
  );
}
