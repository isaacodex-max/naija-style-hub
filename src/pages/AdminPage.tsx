import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { MOCK_PRODUCTS, Product, formatPrice } from "@/data/products";
import { Navigate } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Package, DollarSign, ShoppingBag, TrendingUp, Plus, Trash2, Edit } from "lucide-react";

const AdminPage = () => {
  const { user, isAdmin, orders } = useAuth();
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState<"dashboard" | "products" | "orders">("dashboard");
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  const [form, setForm] = useState({
    name: "", description: "", price: "", category: "Men" as "Men" | "Women" | "Kids",
    sizes: "M,L,XL", stock: "10",
  });

  if (!user || !isAdmin) return <Navigate to="/login" />;

  const totalRevenue = orders.reduce((sum, o) => o.paymentStatus === "Paid" ? sum + o.totalAmount : sum, 0);
  const totalOrders = orders.length;
  const totalProducts = products.length;

  const stats = [
    { label: "Total Revenue", value: formatPrice(totalRevenue), icon: DollarSign, color: "bg-primary/10 text-primary" },
    { label: "Total Orders", value: totalOrders.toString(), icon: ShoppingBag, color: "bg-secondary/10 text-secondary" },
    { label: "Total Products", value: totalProducts.toString(), icon: Package, color: "bg-accent/10 text-accent-foreground" },
    { label: "Avg Order", value: totalOrders > 0 ? formatPrice(totalRevenue / totalOrders) : "₦0", icon: TrendingUp, color: "bg-primary/10 text-primary" },
  ];

  const handleAddProduct = () => {
    if (!form.name || !form.price) { toast.error("Fill required fields"); return; }
    const newProduct: Product = {
      id: Date.now().toString(),
      name: form.name,
      description: form.description,
      price: Number(form.price),
      category: form.category,
      sizes: form.sizes.split(",").map(s => s.trim()),
      images: [products[0]?.images[0] || ""],
      stock: Number(form.stock),
      createdAt: new Date().toISOString(),
    };
    setProducts(prev => [newProduct, ...prev]);
    setForm({ name: "", description: "", price: "", category: "Men", sizes: "M,L,XL", stock: "10" });
    setShowForm(false);
    toast.success("Product added!");
  };

  const handleDelete = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    toast.success("Product deleted");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>

      <div className="mt-6 flex gap-2 border-b border-border">
        {(["dashboard", "products", "orders"] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`border-b-2 px-4 py-3 text-sm font-medium capitalize transition-colors ${activeTab === tab ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "dashboard" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(s => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-5">
              <div className={`inline-flex rounded-lg p-2 ${s.color}`}><s.icon className="h-5 w-5" /></div>
              <p className="mt-3 text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </motion.div>
      )}

      {activeTab === "products" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{products.length} products</p>
            <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
              <Plus className="h-4 w-4" /> Add Product
            </button>
          </div>

          {showForm && (
            <div className="mb-6 rounded-xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-bold">New Product</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <input placeholder="Product name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm" />
                <input placeholder="Price" type="number" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm" />
                <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value as any }))} className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm">
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Kids">Kids</option>
                </select>
                <input placeholder="Sizes (comma-separated)" value={form.sizes} onChange={e => setForm(p => ({ ...p, sizes: e.target.value }))} className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm" />
                <input placeholder="Stock" type="number" value={form.stock} onChange={e => setForm(p => ({ ...p, stock: e.target.value }))} className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm" />
                <textarea placeholder="Description" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm sm:col-span-2" />
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={handleAddProduct} className="rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground">Save Product</button>
                <button onClick={() => setShowForm(false)} className="rounded-lg border border-border px-6 py-2 text-sm">Cancel</button>
              </div>
            </div>
          )}

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Stock</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={p.images[0]} alt={p.name} className="h-10 w-10 rounded-md object-cover" />
                        <span className="font-medium">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{p.category}</td>
                    <td className="px-4 py-3 font-semibold">{formatPrice(p.price)}</td>
                    <td className="px-4 py-3">{p.stock}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => handleDelete(p.id)} className="rounded p-1.5 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {activeTab === "orders" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6">
          {orders.length === 0 ? (
            <p className="py-12 text-center text-muted-foreground">No orders yet</p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-muted">
                  <tr>
                    <th className="px-4 py-3 font-medium">Order ID</th>
                    <th className="px-4 py-3 font-medium">Customer</th>
                    <th className="px-4 py-3 font-medium">Total</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id} className="border-b border-border last:border-0">
                      <td className="px-4 py-3 font-mono text-xs">{o.id}</td>
                      <td className="px-4 py-3">{o.deliveryAddress.fullName}</td>
                      <td className="px-4 py-3 font-semibold">{formatPrice(o.totalAmount)}</td>
                      <td className="px-4 py-3"><span className="rounded-full bg-secondary px-2 py-1 text-xs font-semibold text-secondary-foreground">{o.orderStatus}</span></td>
                      <td className="px-4 py-3 text-muted-foreground">{new Date(o.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default AdminPage;
