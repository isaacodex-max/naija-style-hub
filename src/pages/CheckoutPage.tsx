import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { NIGERIAN_STATES, formatPrice, FREE_DELIVERY_THRESHOLD, Order } from "@/data/products";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { CreditCard, ArrowLeft } from "lucide-react";

const CheckoutPage = () => {
  const { items, totalPrice, discountPercent, clearCart } = useCart();
  const { user, addOrder } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    state: "",
    paymentMethod: "paystack" as "paystack" | "flutterwave",
  });
  const [loading, setLoading] = useState(false);

  const discountAmount = totalPrice * (discountPercent / 100);
  const deliveryFee = totalPrice >= FREE_DELIVERY_THRESHOLD ? 0 : 2500;
  const finalTotal = totalPrice - discountAmount + deliveryFee;

  if (items.length === 0) {
    navigate("/shop");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.phone || !form.address || !form.state) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);

    // Simulate payment
    await new Promise(r => setTimeout(r, 2000));

    const order: Order = {
      id: `ORD-${Date.now()}`,
      userId: user?.id || "guest",
      products: items.map(i => ({
        productId: i.product.id,
        quantity: i.quantity,
        size: i.selectedSize,
        name: i.product.name,
        price: i.product.price,
      })),
      totalAmount: finalTotal,
      paymentMethod: form.paymentMethod,
      paymentStatus: "Paid",
      orderStatus: "Paid",
      deliveryAddress: {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        address: form.address,
        state: form.state,
      },
      createdAt: new Date().toISOString(),
    };

    addOrder(order);
    clearCart();
    setLoading(false);
    toast.success("Order placed successfully!");
    navigate("/orders");
  };

  const updateForm = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  return (
    <div className="container mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <h1 className="font-display text-3xl font-bold">Checkout</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <motion.form onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-display text-lg font-bold">Delivery Information</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <input value={form.fullName} onChange={e => updateForm("fullName", e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <input type="email" value={form.email} onChange={e => updateForm("email", e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
              </div>
              <div>
                <label className="text-sm font-medium">Phone</label>
                <input value={form.phone} onChange={e => updateForm("phone", e.target.value)} placeholder="+234..." className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
              </div>
              <div>
                <label className="text-sm font-medium">State</label>
                <select value={form.state} onChange={e => updateForm("state", e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required>
                  <option value="">Select state</option>
                  {NIGERIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium">Delivery Address</label>
                <textarea value={form.address} onChange={e => updateForm("address", e.target.value)} rows={3} className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
              </div>
            </div>

            <h2 className="mt-8 font-display text-lg font-bold">Payment Method</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {(["paystack", "flutterwave"] as const).map(method => (
                <button key={method} type="button" onClick={() => updateForm("paymentMethod", method)}
                  className={`flex items-center gap-3 rounded-lg border p-4 text-left transition-colors ${form.paymentMethod === method ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                  <CreditCard className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-semibold capitalize">{method}</p>
                    <p className="text-xs text-muted-foreground">Pay securely with {method}</p>
                  </div>
                </button>
              ))}
            </div>

            <button type="submit" disabled={loading}
              className="mt-8 w-full rounded-lg bg-primary py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50">
              {loading ? "Processing payment..." : `Pay ${formatPrice(finalTotal)}`}
            </button>
          </div>
        </motion.form>

        {/* Order Summary */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="font-display text-lg font-bold">Order Summary</h2>
          <div className="mt-4 flex flex-col gap-3">
            {items.map(item => (
              <div key={`${item.product.id}-${item.selectedSize}`} className="flex gap-3">
                <img src={item.product.images[0]} alt={item.product.name} className="h-14 w-14 rounded-md object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.product.name}</p>
                  <p className="text-xs text-muted-foreground">Size: {item.selectedSize} × {item.quantity}</p>
                </div>
                <p className="text-sm font-semibold">{formatPrice(item.product.price * item.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(totalPrice)}</span></div>
            {discountAmount > 0 && <div className="flex justify-between text-secondary"><span>Discount</span><span>-{formatPrice(discountAmount)}</span></div>}
            <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}</span></div>
            <div className="flex justify-between border-t border-border pt-2 text-base font-bold"><span>Total</span><span className="text-primary">{formatPrice(finalTotal)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
