import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Truck, Shield, RotateCcw } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import categoryMen from "@/assets/category-men.jpg";
import categoryWomen from "@/assets/category-women.jpg";
import categoryKids from "@/assets/category-kids.jpg";
import ProductCard from "@/components/ProductCard";
import { MOCK_PRODUCTS, formatPrice } from "@/data/products";

const categories = [
  { name: "Men", image: categoryMen, desc: "Agbada, Senator, Kaftan" },
  { name: "Women", image: categoryWomen, desc: "Ankara, Aso-Oke, Adire" },
  { name: "Kids", image: categoryKids, desc: "Dashiki, Mini Agbada" },
];

const features = [
  { icon: Truck, title: "Free Delivery", desc: "On orders over ₦50,000" },
  { icon: Shield, title: "Secure Payment", desc: "Paystack & Flutterwave" },
  { icon: RotateCcw, title: "Easy Returns", desc: "7-day return policy" },
];

const Index = () => {
  const featured = MOCK_PRODUCTS.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[500px] overflow-hidden">
        <img src={heroBanner} alt="Nigerian fashion" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        <div className="container relative mx-auto flex h-full items-center px-4">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-lg">
            <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-xs font-semibold text-primary-foreground backdrop-blur">New Collection 2024</span>
            <h1 className="mt-4 font-display text-5xl font-bold leading-tight text-primary-foreground md:text-6xl">
              Wear Your <span className="text-gradient-gold">Culture</span>
            </h1>
            <p className="mt-4 text-base text-primary-foreground/80">Discover premium Nigerian fashion — Ankara, Aso-Oke, Adire and more. Handcrafted with love, delivered to your doorstep.</p>
            <div className="mt-8 flex gap-3">
              <Link to="/shop" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-all hover:bg-primary/90 hover:gap-3">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/shop?category=Women" className="inline-flex items-center rounded-lg border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/10">
                Women's Collection
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto grid grid-cols-1 divide-y divide-border px-4 md:grid-cols-3 md:divide-x md:divide-y-0">
          {features.map(f => (
            <div key={f.title} className="flex items-center gap-4 px-6 py-5">
              <f.icon className="h-8 w-8 text-primary" />
              <div>
                <h4 className="text-sm font-bold">{f.title}</h4>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold">Shop by Category</h2>
          <p className="mt-2 text-muted-foreground">Find your perfect Nigerian style</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {categories.map((cat, i) => (
            <motion.div key={cat.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
              <Link to={`/shop?category=${cat.name}`} className="group relative block aspect-[3/4] overflow-hidden rounded-xl">
                <img src={cat.image} alt={cat.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="font-display text-2xl font-bold text-primary-foreground">{cat.name}</h3>
                  <p className="mt-1 text-sm text-primary-foreground/70">{cat.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-foreground transition-all group-hover:gap-2">
                    Browse <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-cream py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold">Featured Products</h2>
              <p className="mt-1 text-muted-foreground">Our bestselling pieces</p>
            </div>
            <Link to="/shop" className="text-sm font-semibold text-primary hover:underline">View All →</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-hero-gradient py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-primary-foreground md:text-4xl">Ready to Slay in Nigerian Fashion?</h2>
          <p className="mx-auto mt-3 max-w-md text-primary-foreground/80">Use code <strong>WELCOME15</strong> for 15% off your first order.</p>
          <Link to="/shop" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3 text-sm font-bold text-accent-foreground transition-all hover:gap-3">
            Start Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
