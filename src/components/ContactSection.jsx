import { Phone, Mail, MessageCircle } from "lucide-react";
const ContactSection = () => {
    return (<section className="mt-8 px-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
        Contact
      </h2>
      <div className="bg-card rounded-lg shadow-card divide-y divide-border">
        <a href="tel:+919876543210" className="flex items-center gap-4 p-4 active:bg-secondary transition-colors">
          <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
            <Phone className="w-5 h-5 text-primary"/>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground tabular-nums">+91 98765 43210</p>
            <p className="text-xs text-muted-foreground">Primary Contact</p>
          </div>
        </a>
        <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 active:bg-secondary transition-colors">
          <div className="w-10 h-10 rounded-sm bg-success/10 flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-success"/>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">WhatsApp Chat</p>
            <p className="text-xs text-muted-foreground">Quick enquiry</p>
          </div>
        </a>
        <a href="mailto:info@shiddeshwarautomobiles.com" className="flex items-center gap-4 p-4 active:bg-secondary transition-colors">
          <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
            <Mail className="w-5 h-5 text-primary"/>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">info@shiddeshwarautomobiles.com</p>
            <p className="text-xs text-muted-foreground">Email Us</p>
          </div>
        </a>
      </div>

      {/* Map */}
      <div className="mt-4 rounded-lg overflow-hidden shadow-card h-48">
        <iframe title="Shri Shiddeshwar Automobiles Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3829.0!2d74.58!3d16.42!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sChikodi%2C+Karnataka!5e0!3m2!1sen!2sin!4v1" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
      </div>
    </section>);
};
export default ContactSection;
