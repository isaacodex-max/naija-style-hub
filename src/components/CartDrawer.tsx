import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice, FREE_DELIVERY_THRESHOLD } from "@/data/products";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const CartDrawer = () => {
  const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalPrice, discountCode, discountPercent, applyDiscount } = useCart();
  const navigate = useNavigate();
  const [codeInput, setCodeInput] = useState("");

  const discountAmount = totalPrice * (discountPercent / 100);
  const deliveryFee = totalPrice >= FREE_DELIVERY_THRESHOLD ? 0 : 2500;
  const finalTotal = totalPrice - discountAmount + deliveryFee;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-foreground/40" onClick={() => setIsCartOpen(false)} />
          <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background shadow-2xl">
            <div className="flex items-center justify-between border-b border-border p-4">
              <h2 className="font-display text-lg font-bold">Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)} className="rounded-full p-2 hover:bg-muted"><X className="h-5 w-5" /></button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
                <ShoppingBag className="h-16 w-16 text-muted-foreground/30" />
                <p className="text-muted-foreground">Your cart is empty</p>
                <button onClick={() => { setIsCartOpen(false); navigate("/shop"); }} className="rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground">
                  Start Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="flex flex-col gap-4">
                    {items.map(item => (
                      <div key={`${item.product.id}-${item.selectedSize}`} className="flex gap-3 rounded-lg border border-border bg-card p-3">
                        <img src={item.product.images[0]} alt={item.product.name} className="h-20 w-20 rounded-md object-cover" />
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <h4 className="text-sm font-semibold">{item.product.name}</h4>
                            <p className="text-xs text-muted-foreground">Size: {item.selectedSize}</p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 rounded-lg border border-border">
                              <button onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)} className="p-1.5 hover:bg-muted"><Minus className="h-3 w-3" /></button>
                              <span className="text-sm font-medium">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)} className="p-1.5 hover:bg-muted"><Plus className="h-3 w-3" /></button>
                            </div>
                            <span className="text-sm font-bold text-primary">{formatPrice(item.product.price * item.quantity)}</span>
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(item.product.id, item.selectedSize)} className="self-start rounded p-1 hover:bg-destructive/10 hover:text-destructive"><X className="h-4 w-4" /></button>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-2">
                    <input value={codeInput} onChange={e => setCodeInput(e.target.value)} placeholder="Discount code" className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                    <button onClick={() => { applyDiscount(codeInput); setCodeInput(""); }} className="rounded-lg bg-secondary px-4 py-2 text-xs font-semibold text-secondary-foreground">
                      Apply
                    </button>
                  </div>
                  {discountCode && <p className="mt-2 text-xs text-secondary">{discountCode} applied — {discountPercent}% off</p>}
                </div>

                <div className="border-t border-border p-4">
                  <div className="flex flex-col gap-1 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(totalPrice)}</span></div>
                    {discountAmount > 0 && <div className="flex justify-between text-secondary"><span>Discount</span><span>-{formatPrice(discountAmount)}</span></div>}
                    <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}</span></div>
                    {totalPrice < FREE_DELIVERY_THRESHOLD && <p className="text-xs text-muted-foreground">Add {formatPrice(FREE_DELIVERY_THRESHOLD - totalPrice)} more for free delivery</p>}
                    <div className="mt-2 flex justify-between border-t border-border pt-2 text-base font-bold"><span>Total</span><span className="text-primary">{formatPrice(finalTotal)}</span></div>
                  </div>
                  <button onClick={() => { setIsCartOpen(false); navigate("/checkout"); }} className="mt-4 w-full rounded-lg bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">
                    Checkout — {formatPrice(finalTotal)}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
