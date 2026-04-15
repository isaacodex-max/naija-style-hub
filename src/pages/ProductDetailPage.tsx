import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowLeft, ShoppingBag, Minus, Plus } from "lucide-react";
import { MOCK_PRODUCTS, formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import toast from "react-hot-toast";

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedSize("");
    setQuantity(1);
  }, [id]);

  if (!product) {
    return (
      <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold">Product not found</h2>
          <Link to="/shop" className="mt-4 inline-flex items-center gap-2 text-primary hover:underline"><ArrowLeft className="h-4 w-4" /> Back to Shop</Link>
        </div>
      </div>
    );
  }

  const related = MOCK_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize);
    }
    toast.success(`${product.name} (${selectedSize}) added to cart!`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/shop" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to Shop
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden rounded-xl">
          <img src={product.images[0]} alt={product.name} className="h-full max-h-[600px] w-full object-cover" />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">{product.category}</span>
          <h1 className="mt-3 font-display text-3xl font-bold">{product.name}</h1>
          <p className="mt-3 text-2xl font-bold text-primary">{formatPrice(product.price)}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-6">
            <h3 className="text-sm font-semibold">Size</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map(s => (
                <button key={s} onClick={() => setSelectedSize(s)}
                  className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${selectedSize === s ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:border-primary"}`}>
                  {s}
                </button>
              ))}
            </div>
            {!selectedSize && <p className="mt-2 text-xs text-destructive">Please select a size</p>}
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-lg border border-border">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-muted"><Minus className="h-4 w-4" /></button>
              <span className="min-w-[2rem] text-center font-semibold">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-muted"><Plus className="h-4 w-4" /></button>
            </div>
            <span className="text-sm text-muted-foreground">{product.stock} in stock</span>
          </div>

          <button onClick={handleAdd} disabled={!selectedSize}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50">
            <ShoppingBag className="h-4 w-4" /> Add to Cart — {formatPrice(product.price * quantity)}
          </button>

          <div className="mt-6 rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">
            <p>🚚 Free delivery on orders over ₦50,000</p>
            <p className="mt-1">🔄 Easy returns within 7 days</p>
            <p className="mt-1">🔒 Secure checkout with Paystack & Flutterwave</p>
          </div>
        </motion.div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold">You May Also Like</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetailPage;
