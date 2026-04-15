import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, User, Menu, X, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { totalItems, setIsCartOpen } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Shop", path: "/shop" },
    { label: "Men", path: "/shop?category=Men" },
    { label: "Women", path: "/shop?category=Women" },
    { label: "Kids", path: "/shop?category=Kids" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="font-display text-2xl font-bold text-primary">
          NaijaWear
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map(l => (
            <Link key={l.path} to={l.path} className="font-body text-sm font-medium text-foreground/70 transition-colors hover:text-primary">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/shop")} className="rounded-full p-2 text-foreground/70 transition-colors hover:bg-muted hover:text-primary">
            <Search className="h-5 w-5" />
          </button>

          {user ? (
            <div className="hidden items-center gap-3 md:flex">
              {isAdmin && (
                <Link to="/admin" className="rounded-lg bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80">
                  Admin
                </Link>
              )}
              <Link to="/orders" className="text-sm font-medium text-foreground/70 hover:text-primary">
                Orders
              </Link>
              <button onClick={logout} className="text-sm font-medium text-foreground/70 hover:text-destructive">
                Logout
              </button>
              <span className="text-xs font-medium text-muted-foreground">{user.name}</span>
            </div>
          ) : (
            <Link to="/login" className="hidden rounded-full p-2 text-foreground/70 transition-colors hover:bg-muted hover:text-primary md:block">
              <User className="h-5 w-5" />
            </Link>
          )}

          <button onClick={() => setIsCartOpen(true)} className="relative rounded-full p-2 text-foreground/70 transition-colors hover:bg-muted hover:text-primary">
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {totalItems}
              </span>
            )}
          </button>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded-full p-2 text-foreground/70 md:hidden">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {navLinks.map(l => (
                <Link key={l.path} to={l.path} onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 font-body text-sm font-medium text-foreground/70 transition-colors hover:bg-muted hover:text-primary">
                  {l.label}
                </Link>
              ))}
              {user ? (
                <>
                  {isAdmin && <Link to="/admin" onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-sm font-medium text-secondary">Admin Dashboard</Link>}
                  <Link to="/orders" onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-sm font-medium text-foreground/70">My Orders</Link>
                  <button onClick={() => { logout(); setMobileOpen(false); }} className="rounded-lg px-4 py-3 text-left text-sm font-medium text-destructive">Logout</button>
                </>
              ) : (
                <Link to="/login" onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-sm font-medium text-primary">Login / Register</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
