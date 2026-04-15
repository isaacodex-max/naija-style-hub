import categoryMen from "@/assets/category-men.jpg";
import categoryWomen from "@/assets/category-women.jpg";
import categoryKids from "@/assets/category-kids.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Men" | "Women" | "Kids";
  sizes: string[];
  images: string[];
  stock: number;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
}

export interface Order {
  id: string;
  userId: string;
  products: { productId: string; quantity: number; size: string; name: string; price: number }[];
  totalAmount: number;
  paymentMethod: "paystack" | "flutterwave";
  paymentStatus: "Pending" | "Paid" | "Failed";
  orderStatus: "Pending" | "Paid" | "Shipped" | "Delivered";
  deliveryAddress: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    state: string;
  };
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  token: string;
}

export const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe",
  "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara",
  "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau",
  "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"
];

export const DISCOUNT_CODES: Record<string, number> = {
  "NAIJA10": 10,
  "ANKARA20": 20,
  "WELCOME15": 15,
  "FREESHIP": 100,
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "1", name: "Ankara Print Agbada Set", description: "Premium Ankara print agbada with matching cap and pants. Perfect for owambe and special occasions.", price: 45000, category: "Men", sizes: ["M", "L", "XL", "XXL"], images: [categoryMen], stock: 15, createdAt: "2024-01-15"
  },
  {
    id: "2", name: "Royal Ankara Gown", description: "Stunning floor-length Ankara gown with peplum detail. A show-stopper at any event.", price: 35000, category: "Women", sizes: ["S", "M", "L", "XL"], images: [categoryWomen], stock: 20, createdAt: "2024-01-20"
  },
  {
    id: "3", name: "Kids Ankara Outfit", description: "Adorable Ankara set for little ones. Comfortable and stylish for any occasion.", price: 12000, category: "Kids", sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"], images: [categoryKids], stock: 30, createdAt: "2024-02-01"
  },
  {
    id: "4", name: "Senator Style Suit", description: "Classic Nigerian senator suit in premium fabric. Timeless elegance for the modern man.", price: 55000, category: "Men", sizes: ["M", "L", "XL", "XXL"], images: [categoryMen], stock: 10, createdAt: "2024-02-10"
  },
  {
    id: "5", name: "Aso-Oke Blouse & Wrapper", description: "Handwoven Aso-Oke set with intricate patterns. A masterpiece of Yoruba craftsmanship.", price: 75000, category: "Women", sizes: ["S", "M", "L", "XL"], images: [categoryWomen], stock: 8, createdAt: "2024-02-15"
  },
  {
    id: "6", name: "Kids Dashiki Set", description: "Colorful Dashiki top and shorts for kids. Comfortable cotton blend perfect for everyday wear.", price: 8500, category: "Kids", sizes: ["2-3Y", "4-5Y", "6-7Y"], images: [categoryKids], stock: 25, createdAt: "2024-03-01"
  },
  {
    id: "7", name: "Kaftan Embroidered", description: "Luxury embroidered kaftan in premium fabric. Perfect for Jumat and casual Fridays.", price: 38000, category: "Men", sizes: ["L", "XL", "XXL"], images: [categoryMen], stock: 12, createdAt: "2024-03-05"
  },
  {
    id: "8", name: "Adire Maxi Dress", description: "Hand-dyed Adire maxi dress with modern cut. Unique tie-and-dye patterns from Abeokuta.", price: 28000, category: "Women", sizes: ["S", "M", "L"], images: [categoryWomen], stock: 18, createdAt: "2024-03-10"
  },
  {
    id: "9", name: "Mini Agbada Kids", description: "Miniature agbada set for boys. Make your little king stand out at any celebration.", price: 15000, category: "Kids", sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"], images: [categoryKids], stock: 14, createdAt: "2024-03-15"
  },
  {
    id: "10", name: "Ankara Jumpsuit", description: "Trendy Ankara jumpsuit with wide legs. Modern African fashion at its finest.", price: 22000, category: "Women", sizes: ["S", "M", "L", "XL"], images: [categoryWomen], stock: 16, createdAt: "2024-03-20"
  },
  {
    id: "11", name: "Buba & Sokoto Set", description: "Traditional Buba and Sokoto with modern twist. Casual yet distinguished.", price: 32000, category: "Men", sizes: ["M", "L", "XL"], images: [categoryMen], stock: 20, createdAt: "2024-04-01"
  },
  {
    id: "12", name: "Girls Ankara Dress", description: "Beautiful flared Ankara dress for girls. Vibrant prints that kids love.", price: 9500, category: "Kids", sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"], images: [categoryKids], stock: 22, createdAt: "2024-04-05"
  },
];

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", minimumFractionDigits: 0 }).format(price);
};

export const FREE_DELIVERY_THRESHOLD = 50000;
