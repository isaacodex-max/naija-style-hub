import { useAuth } from "@/context/AuthContext";
import { formatPrice } from "@/data/products";
import { Package, Truck, CheckCircle, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const statusIcons: Record<string, typeof Clock> = {
  Pending: Clock,
  Paid: CheckCircle,
  Shipped: Truck,
  Delivered: Package,
};

const statusColors: Record<string, string> = {
  Pending: "bg-accent text-accent-foreground",
  Paid: "bg-secondary text-secondary-foreground",
  Shipped: "bg-primary text-primary-foreground",
  Delivered: "bg-secondary text-secondary-foreground",
};

const OrdersPage = () => {
  const { orders, user } = useAuth();

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold">Please sign in</h2>
          <Link to="/login" className="mt-4 inline-block text-primary hover:underline">Sign In</Link>
        </div>
      </div>
    );
  }

  const userOrders = user.role === "admin" ? orders : orders.filter(o => o.userId === user.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-display text-3xl font-bold">{user.role === "admin" ? "All Orders" : "My Orders"}</h1>

      {userOrders.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-xl border border-border bg-card py-20">
          <Package className="h-16 w-16 text-muted-foreground/30" />
          <p className="mt-4 text-lg font-medium text-muted-foreground">No orders yet</p>
          <Link to="/shop" className="mt-4 rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground">Start Shopping</Link>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-4">
          {userOrders.map((order, i) => {
            const Icon = statusIcons[order.orderStatus] || Clock;
            return (
              <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-border bg-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-muted-foreground">{order.id}</p>
                    <p className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${statusColors[order.orderStatus]}`}>
                      <Icon className="h-3 w-3" /> {order.orderStatus}
                    </span>
                    <span className="text-sm font-bold text-primary">{formatPrice(order.totalAmount)}</span>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {order.products.map((p, j) => (
                    <span key={j} className="rounded-lg bg-muted px-3 py-1 text-xs">{p.name} ×{p.quantity}</span>
                  ))}
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                  <span>{order.deliveryAddress.fullName} — {order.deliveryAddress.state}</span>
                  <span className="ml-3 capitalize">{order.paymentMethod}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
