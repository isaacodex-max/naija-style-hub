import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User, Order } from "@/data/products";
import toast from "react-hot-toast";

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAdmin: boolean;
  orders: Order[];
  addOrder: (order: Order) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USERS = [
  { id: "1", name: "Admin User", email: "admin@naijawear.com", password: "admin123", role: "admin" as const, token: "admin-token-123" },
  { id: "2", name: "Test User", email: "user@naijawear.com", password: "user123", role: "user" as const, token: "user-token-456" },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("naijawear-user");
    return saved ? JSON.parse(saved) : null;
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("naijawear-orders");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (user) localStorage.setItem("naijawear-user", JSON.stringify(user));
    else localStorage.removeItem("naijawear-user");
  }, [user]);

  useEffect(() => {
    localStorage.setItem("naijawear-orders", JSON.stringify(orders));
  }, [orders]);

  const login = async (email: string, password: string): Promise<boolean> => {
    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      toast.success(`Welcome back, ${found.name}!`);
      return true;
    }
    toast.error("Invalid email or password");
    return false;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    if (MOCK_USERS.find(u => u.email === email)) {
      toast.error("Email already exists");
      return false;
    }
    const newUser: User = { id: Date.now().toString(), name, email, role: "user", token: `token-${Date.now()}` };
    MOCK_USERS.push({ ...newUser, password });
    setUser(newUser);
    toast.success("Account created successfully!");
    return true;
  };

  const logout = () => {
    setUser(null);
    toast.success("Logged out successfully");
  };

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAdmin: user?.role === "admin", orders, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
