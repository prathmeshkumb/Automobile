import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
const Footer = () => {
    return (<footer className="bg-foreground text-primary-foreground mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-black text-sm">SS</span>
              </div>
              <div>
                <p className="font-heading font-bold text-sm leading-tight">Shri Shiddeshwar</p>
                <p className="text-[11px] opacity-70 leading-tight">Automobiles</p>
              </div>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Trusted 2-wheeler service center in Chikodi since 2011. Service & spare parts.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-sm mb-4">Quick Links</h3>
            <div className="space-y-2">
              {[
            { to: "/about", label: "About Us" },
            { to: "/services", label: "Services" },
            { to: "/products", label: "Spare Parts" },
            { to: "/booking", label: "Book Service" },
            { to: "/contact", label: "Contact Us" },
        ].map((link) => (<Link key={link.to} to={link.to} className="block text-sm opacity-70 hover:opacity-100 transition-opacity">
                  {link.label}
                </Link>))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-sm mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 opacity-70"/>
                <p className="text-sm opacity-70">B K College Road, Chikodi, Belgaum – 591201, Karnataka</p>
              </div>
              <a href="tel:+919876543210" className="flex items-center gap-2 text-sm opacity-70 hover:opacity-100">
                <Phone className="w-4 h-4 shrink-0"/>
                +91 98765 43210
              </a>
              <a href="mailto:info@shiddeshwarautomobiles.com" className="flex items-center gap-2 text-sm opacity-70 hover:opacity-100">
                <Mail className="w-4 h-4 shrink-0"/>
                info@shiddeshwarautomobiles.com
              </a>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-heading font-semibold text-sm mb-4">Business Hours</h3>
            <div className="space-y-2 text-sm opacity-70">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 shrink-0"/>
                <span>Mon – Sat: 9:00 AM – 8:00 PM</span>
              </div>
              <p className="pl-6">Sunday: Closed</p>
            </div>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 bg-success/20 text-success px-3 py-2 rounded-lg text-sm font-medium hover:bg-success/30 transition-colors">
              <MessageCircle className="w-4 h-4"/>
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-50">
            © {new Date().getFullYear()} Shri Shiddeshwar Automobiles. Est. 2011 · Chikodi, Karnataka
          </p>
          <p className="text-xs opacity-50">15+ Years of Trusted Service</p>
        </div>
      </div>
    </footer>);
};
export default Footer;
