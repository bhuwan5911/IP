import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { ShoppingBag, Plus, MessageCircle, User, LogOut, Receipt, Heart, Sun, Moon } from "lucide-react";
import { useStore } from "@/store/store";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function Header() {
  const { currentUser, logout, unreadChats } = useStore();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    toast.success("Logged out");
    navigate({ to: "/" });
    router.invalidate();
  };

  const unreadCount = unreadChats?.length || 0;

  return (
    <header className="sticky top-0 z-50 glass-strong border-b border-glass-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-9 w-9 rounded-xl gradient-primary shadow-glow flex items-center justify-center">
            <ShoppingBag className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold gradient-text hidden sm:inline">LocalMart</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/listings"
            className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-secondary transition-colors"
            activeProps={{ className: "px-3 py-2 rounded-lg text-sm font-medium bg-secondary" }}
          >
            Browse
          </Link>
          {currentUser ? (
            <>
              <Link to="/create" className="hidden sm:block">
                <Button size="sm" variant="default" className="gap-1.5">
                  <Plus className="h-4 w-4" /> Sell
                </Button>
              </Link>
              <Link to="/create" className="sm:hidden">
                <Button size="icon" variant="default">
                  <Plus className="h-4 w-4" />
                </Button>
              </Link>

              {/* Saved / Wishlist */}
              <Link
                to="/saved"
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
                title="Saved items"
              >
                <Heart className="h-5 w-5" />
              </Link>

              {/* Chats with unread badge */}
              <Link
                to="/chats"
                className="relative p-2 rounded-lg hover:bg-secondary transition-colors"
                title="Chats"
              >
                <MessageCircle className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </Link>

              <Link
                to="/transactions"
                className="p-2 rounded-lg hover:bg-secondary transition-colors hidden sm:block"
                title="Transactions"
              >
                <Receipt className="h-5 w-5" />
              </Link>
              <Link
                to="/profile/$userId"
                params={{ userId: currentUser.id }}
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
                title="Profile"
              >
                <img
                  src={currentUser.profileImage}
                  alt={currentUser.name}
                  className="h-7 w-7 rounded-full ring-2 ring-primary/30"
                />
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button size="sm" variant="ghost">Log in</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Join free</Button>
              </Link>
            </>
          )}

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark"
              ? <Sun className="h-5 w-5 text-amber-400" />
              : <Moon className="h-5 w-5 text-indigo-500" />
            }
          </button>
        </nav>
      </div>
    </header>
  );
}
