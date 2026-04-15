import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="font-display text-xl font-bold text-primary">NaijaWear</h3>
            <p className="mt-3 text-sm text-muted-foreground">Celebrating Nigerian fashion with modern African designs. Quality Ankara, Aso-Oke, and contemporary African wear.</p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground">Shop</h4>
            <div className="mt-3 flex flex-col gap-2">
              <Link to="/shop?category=Men" className="text-sm text-muted-foreground hover:text-primary">Men</Link>
              <Link to="/shop?category=Women" className="text-sm text-muted-foreground hover:text-primary">Women</Link>
              <Link to="/shop?category=Kids" className="text-sm text-muted-foreground hover:text-primary">Kids</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground">Support</h4>
            <div className="mt-3 flex flex-col gap-2">
              <span className="text-sm text-muted-foreground">help@naijawear.com</span>
              <span className="text-sm text-muted-foreground">+234 801 234 5678</span>
              <span className="text-sm text-muted-foreground">Lagos, Nigeria</span>
            </div>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground">Info</h4>
            <div className="mt-3 flex flex-col gap-2">
              <span className="text-sm text-muted-foreground">Free delivery over ₦50,000</span>
              <span className="text-sm text-muted-foreground">Easy returns within 7 days</span>
              <span className="text-sm text-muted-foreground">Secure payment</span>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} NaijaWear. All rights reserved. Made with ❤️ in Nigeria.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
