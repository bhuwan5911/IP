import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageSquare, MapPin } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — LocalMart" },
      { name: "description", content: "Questions, feedback, or want to bring LocalMart to your campus? Get in touch." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", email: "", subject: "", message: "" });
      toast.success("Message sent! We'll reply within 24 hours.");
    }, 600);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold">Get in touch</h1>
        <p className="text-lg text-muted-foreground mt-2">We read every message. Promise.</p>
      </header>

      <div className="grid lg:grid-cols-[1fr_2fr] gap-6">
        <aside className="space-y-3">
          {[
            { icon: Mail, title: "Email us", value: "hello@localmart.app", sub: "Replies within 24h" },
            { icon: MessageSquare, title: "Press & partnerships", value: "press@localmart.app", sub: "For media enquiries" },
            { icon: MapPin, title: "HQ", value: "Mumbai, India", sub: "Hostel-grown, internet-native" },
          ].map(({ icon: Icon, title, value, sub }) => (
            <div key={title} className="glass rounded-2xl p-5">
              <Icon className="h-6 w-6 text-primary mb-2" />
              <p className="font-semibold">{title}</p>
              <p className="text-sm text-primary">{value}</p>
              <p className="text-xs text-muted-foreground mt-1">{sub}</p>
            </div>
          ))}
        </aside>

        <form onSubmit={onSubmit} className="glass-strong rounded-3xl p-7 shadow-card space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="subject">Subject</Label>
            <Input id="subject" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" rows={6} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </div>
          <Button type="submit" size="lg" className="w-full shadow-glow" disabled={sending}>
            {sending ? "Sending…" : "Send message"}
          </Button>
        </form>
      </div>
    </div>
  );
}
