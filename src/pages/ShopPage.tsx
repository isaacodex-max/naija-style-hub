import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { MOCK_PRODUCTS, Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";

const CATEGORIES = ["All", "Men", "Women", "Kids"];
const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under ₦15,000", min: 0, max: 15000 },
  { label: "₦15,000 - ₦30,000", min: 15000, max: 30000 },
  { label: "₦30,000 - ₦50,000", min: 30000, max: 50000 },
  { label: "Over ₦50,000", min: 50000, max: Infinity },
];

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [priceRange, setPriceRange] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const cat = searchParams.get("category") || "All";
    setCategory(cat);
  }, [searchParams]);

  const filtered = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => {
      if (category !== "All" && p.category !== category) return false;
      const range = PRICE_RANGES[priceRange];
      if (p.price < range.min || p.price > range.max) return false;
      if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [category, priceRange, searchQuery]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">Shop</h1>
        <p className="mt-1 text-muted-foreground">Discover our collection of Nigerian fashion</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2"><X className="h-4 w-4 text-muted-foreground" /></button>
          )}
        </div>
        <button onClick={() => setShowFilters(!showFilters)} className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium md:hidden">
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <div className={`${showFilters ? "block" : "hidden"} w-full shrink-0 md:block md:w-56`}>
          <div className="rounded-xl border border-border bg-card p-4">
            <h3 className="font-display text-sm font-bold">Category</h3>
            <div className="mt-3 flex flex-col gap-1">
              {CATEGORIES.map(c => (
                <button key={c} onClick={() => { setCategory(c); if (isMobile) setShowFilters(false); }}
                  className={`rounded-lg px-3 py-2 text-left text-sm transition-colors ${category === c ? "bg-primary text-primary-foreground font-semibold" : "text-foreground/70 hover:bg-muted"}`}>
                  {c}
                </button>
              ))}
            </div>
            <h3 className="mt-6 font-display text-sm font-bold">Price Range</h3>
            <div className="mt-3 flex flex-col gap-1">
              {PRICE_RANGES.map((r, i) => (
                <button key={r.label} onClick={() => { setPriceRange(i); if (isMobile) setShowFilters(false); }}
                  className={`rounded-lg px-3 py-2 text-left text-sm transition-colors ${priceRange === i ? "bg-primary text-primary-foreground font-semibold" : "text-foreground/70 hover:bg-muted"}`}>
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1">
          <p className="mb-4 text-sm text-muted-foreground">{filtered.length} product{filtered.length !== 1 ? "s" : ""} found</p>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card py-20">
              <p className="text-lg font-medium text-muted-foreground">No products found</p>
              <p className="mt-1 text-sm text-muted-foreground">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
