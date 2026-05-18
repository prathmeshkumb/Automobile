import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/products", label: "Products" },
    { to: "/gallery", label: "Gallery" },
    { to: "/booking", label: "Book Service" },
    { to: "/contact", label: "Contact" },
];
const Navbar = () => {
    const [open, setOpen] = useState(false);
    const location = useLocation();
    return (<nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-black text-sm">SS</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-heading font-bold text-sm text-foreground leading-tight">Shri Shiddeshwar</p>
              <p className="text-[11px] text-muted-foreground leading-tight">Automobiles</p>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (<Link key={link.to} to={link.to} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === link.to
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
                {link.label}
              </Link>))}
          </div>

          <div className="flex items-center gap-3">
            <a href="tel:+919876543210" className="hidden sm:flex items-center gap-2 bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
              <Phone className="w-4 h-4"/>
              Call Now
            </a>
            <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-md text-foreground hover:bg-secondary">
              {open ? <X className="w-5 h-5"/> : <Menu className="w-5 h-5"/>}
            </button>
          </div>
          {/* <Link to="/admin">
  <button className="bg-red-500 text-white px-4 py-2 rounded">
    Admin
  </button>
</Link> */}
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="lg:hidden overflow-hidden border-t border-border bg-card">
            <div className="px-4 py-3 space-y-1">
              {links.map((link) => (<Link key={link.to} to={link.to} onClick={() => setOpen(false)} className={`block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${location.pathname === link.to
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"}`}>
                  {link.label}
                </Link>))}
              <a href="tel:+919876543210" className="flex items-center justify-center gap-2 bg-accent text-accent-foreground px-4 py-3 rounded-lg text-sm font-semibold mt-2">
                <Phone className="w-4 h-4"/>
                Call Now
              </a>
            </div>
          </motion.div>)}
      </AnimatePresence>
    </nav>);
};
export default Navbar;
