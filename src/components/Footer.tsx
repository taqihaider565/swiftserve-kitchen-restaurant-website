import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-foreground text-background py-12">
    <div className="container">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-lg font-bold mb-3">
            GHOST<span className="text-primary">EATS</span>
          </h3>
          <p className="text-sm opacity-70 max-w-xs">
            Premium delivery-only kitchen. Fresh, fast, and made with care — straight to your door.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-3 uppercase tracking-wider opacity-50">Quick Links</h4>
          <nav className="flex flex-col gap-2">
            <Link to="/" className="text-sm opacity-70 hover:opacity-100 transition-opacity">Home</Link>
            <Link to="/menu" className="text-sm opacity-70 hover:opacity-100 transition-opacity">Menu</Link>
            <Link to="/contact" className="text-sm opacity-70 hover:opacity-100 transition-opacity">Contact</Link>
          </nav>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-3 uppercase tracking-wider opacity-50">Hours</h4>
          <p className="text-sm opacity-70">Mon – Sun: 11:00 AM – 10:00 PM</p>
          <p className="text-sm opacity-70 mt-1">Delivery only — no dine-in</p>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-background/10 text-center">
        <p className="text-xs opacity-50">© 2026 GhostEats. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
