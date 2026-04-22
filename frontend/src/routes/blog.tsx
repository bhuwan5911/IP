import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — LocalMart" },
      { name: "description", content: "Stories, guides, and tips from the LocalMart team and student community." },
    ],
  }),
  component: BlogPage,
});

const posts = [
  {
    id: "1",
    title: "How to price your second-hand textbook (without underselling)",
    excerpt: "A simple three-step formula based on edition, condition, and demand. Most students undercharge by 30%.",
    author: "Aarav Mehta",
    date: "Apr 12, 2026",
    readTime: "5 min",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=800&q=80",
    category: "Sellers",
  },
  {
    id: "2",
    title: "The hostel sustainability movement is bigger than you think",
    excerpt: "Why second-hand is becoming the default for Gen Z, and how reuse culture is reshaping campus life.",
    author: "Priya Sharma",
    date: "Apr 5, 2026",
    readTime: "7 min",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80",
    category: "Stories",
  },
  {
    id: "3",
    title: "Buying a used laptop on campus — a checklist that won't fail you",
    excerpt: "Battery health, hinge wobble, port damage, OS reinstall, warranty transfer. The ten things to verify.",
    author: "Rohan Verma",
    date: "Mar 28, 2026",
    readTime: "6 min",
    cover: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    category: "Buyers",
  },
  {
    id: "4",
    title: "Notes culture: why topper notes are the most undervalued thing on campus",
    excerpt: "₹250 for hand-curated, exam-tested material? It's a steal. We dig into the economics.",
    author: "Sara K.",
    date: "Mar 20, 2026",
    readTime: "4 min",
    cover: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
    category: "Stories",
  },
  {
    id: "5",
    title: "End of semester checklist: what to sell before you leave",
    excerpt: "Don't lug it home. Don't throw it away. List it. Here's the 12-item checklist every student should run.",
    author: "Aarav Mehta",
    date: "Mar 12, 2026",
    readTime: "3 min",
    cover: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800&q=80",
    category: "Sellers",
  },
  {
    id: "6",
    title: "Building LocalMart: from a WhatsApp group to 12,000 students",
    excerpt: "The story of how a single hostel chat turned into a marketplace serving 50+ campuses.",
    author: "The team",
    date: "Mar 1, 2026",
    readTime: "9 min",
    cover: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    category: "Behind the scenes",
  },
];

function BlogPage() {
  const [hero, ...rest] = posts;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold">The LocalMart blog</h1>
        <p className="text-lg text-muted-foreground mt-2">Guides, stories, and the occasional rant from campus.</p>
      </header>

      {/* Hero post */}
      <article className="glass-strong rounded-3xl overflow-hidden shadow-card grid md:grid-cols-2 mb-10 group cursor-pointer">
        <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
          <img src={hero.cover} alt={hero.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
        <div className="p-7 sm:p-10 flex flex-col justify-center">
          <span className="text-xs font-semibold text-accent uppercase tracking-wide">{hero.category}</span>
          <h2 className="text-3xl font-bold mt-2 group-hover:text-primary transition-colors">{hero.title}</h2>
          <p className="text-muted-foreground mt-3">{hero.excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-5">
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {hero.date}</span>
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {hero.readTime}</span>
            <span>by {hero.author}</span>
          </div>
          <span className="mt-5 inline-flex items-center gap-1 text-sm text-primary font-medium">
            Read story <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </article>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {rest.map((p) => (
          <article key={p.id} className="glass rounded-2xl overflow-hidden shadow-card group cursor-pointer hover:shadow-glow transition-all hover:-translate-y-1">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={p.cover} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <span className="text-xs font-semibold text-accent uppercase tracking-wide">{p.category}</span>
              <h3 className="font-semibold text-lg mt-1.5 group-hover:text-primary transition-colors line-clamp-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{p.excerpt}</p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground mt-4">
                <span>{p.date}</span>
                <span>•</span>
                <span>{p.readTime}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="glass-strong rounded-3xl p-8 mt-16 text-center shadow-card">
        <h3 className="text-2xl font-bold">Get the monthly digest</h3>
        <p className="text-muted-foreground text-sm mt-1">One email per month. The best stories, zero spam.</p>
        <form className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto mt-5" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="you@college.edu" className="flex-1 px-4 py-2.5 rounded-lg bg-input border border-border focus:outline-none focus:ring-2 focus:ring-ring" />
          <button type="submit" className="px-5 py-2.5 rounded-lg gradient-primary text-primary-foreground font-medium shadow-glow hover:opacity-90 transition">Subscribe</button>
        </form>
        <p className="text-xs text-muted-foreground mt-3">
          Prefer the source? <Link to="/contact" className="text-primary hover:underline">Pitch us a story</Link>.
        </p>
      </div>
    </div>
  );
}
