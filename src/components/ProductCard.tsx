import { Product, formatPrice } from "@/data/products";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface Props {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: Props) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link to={`/product/${product.id}`} className="group block overflow-hidden rounded-xl border border-border bg-card transition-all hover:shadow-warm">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute left-3 top-3 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            {product.category}
          </div>
          {product.stock < 5 && (
            <div className="absolute right-3 top-3 rounded-full bg-destructive px-3 py-1 text-xs font-semibold text-destructive-foreground">
              Low Stock
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-display text-sm font-semibold leading-tight">{product.name}</h3>
          <p className="mt-1 text-xs text-muted-foreground line-clamp-1">{product.description}</p>
          <p className="mt-2 font-body text-lg font-bold text-primary">{formatPrice(product.price)}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {product.sizes.map(s => (
              <span key={s} className="rounded border border-border px-2 py-0.5 text-[10px] text-muted-foreground">{s}</span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
