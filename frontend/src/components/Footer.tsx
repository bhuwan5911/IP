import { Link } from "@tanstack/react-router";
import { ShoppingBag, Twitter, Instagram, Github } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 glass-strong border-t border-glass-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div className="col-span-2 sm:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl gradient-primary shadow-glow flex items-center justify-center">
                <ShoppingBag className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold gradient-text">LocalMart</span>
            </Link>
            <p className="text-sm text-muted-foreground mt-3 max-w-xs">
              The trusted marketplace built for college students, by college students.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="h-9 w-9 rounded-full glass flex items-center justify-center hover:shadow-glow transition" aria-label="Twitter"><Twitter className="h-4 w-4" /></a>
              <a href="#" className="h-9 w-9 rounded-full glass flex items-center justify-center hover:shadow-glow transition" aria-label="Instagram"><Instagram className="h-4 w-4" /></a>
              <a href="#" className="h-9 w-9 rounded-full glass flex items-center justify-center hover:shadow-glow transition" aria-label="GitHub"><Github className="h-4 w-4" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm">Marketplace</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/listings" className="hover:text-foreground">Browse</Link></li>
              <li><Link to="/create" className="hover:text-foreground">Sell an item</Link></li>
              <li><Link to="/how-it-works" className="hover:text-foreground">How it works</Link></li>
              <li><Link to="/pricing" className="hover:text-foreground">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground">About</Link></li>
              <li><Link to="/blog" className="hover:text-foreground">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
              <li><Link to="/safety" className="hover:text-foreground">Safety</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/faq" className="hover:text-foreground">FAQ</Link></li>
              <li><Link to="/terms" className="hover:text-foreground">Terms</Link></li>
              <li><Link to="/privacy" className="hover:text-foreground">Privacy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {year} LocalMart. Made with ☕ on campus.</p>
          <p>Trusted by students across 50+ campuses.</p>
        </div>
      </div>
    </footer>
  );
}
