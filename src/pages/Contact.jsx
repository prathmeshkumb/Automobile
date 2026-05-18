import { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  Loader2,
  Headphones
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import api from "@/lib/api";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // Sends the message to the backend we set up earlier
      await api.post("/api/contacts", form);
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Failed to send message", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    { icon: Phone, title: "+91 98765 43210", sub: "Primary Support", href: "tel:+919876543210", color: "text-blue-600 bg-blue-100" },
    { icon: MessageCircle, title: "WhatsApp Us", sub: "Quick Enquiries", href: "https://wa.me/919876543210", color: "text-green-600 bg-green-100" },
    { icon: Mail, title: "info@shiddeshwar.com", sub: "Email Support", href: "mailto:info@shiddeshwarautomobiles.com", color: "text-orange-600 bg-orange-100" },
  ];

  return (
    <div className="min-h-screen bg-muted/20 pb-20">
      
      {/* Hero Header */}
      <div className="relative bg-primary overflow-hidden pb-12">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        <div className="relative mx-auto max-w-4xl px-4 py-16 sm:py-20 text-center z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
              <Headphones className="h-8 w-8 text-white" />
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-white">
              Get in Touch
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/80 max-w-xl mx-auto">
              Have a question about a spare part or need to schedule a major repair? We are here to help.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 bg-card rounded-2xl p-6 sm:p-10 shadow-card border"
          >
            <h2 className="font-heading font-bold text-2xl text-foreground mb-6">Send us a Message</h2>
            
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div 
                  key="success" 
                  initial={{ opacity: 0, scale: 0.95 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 border-8 border-green-100">
                    <CheckCircle2 className="w-10 h-10 text-success" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground mb-6 max-w-sm">
                    Thank you for reaching out. Our team will get back to you as soon as possible.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)} 
                    className="text-primary font-semibold hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground ml-1">Full Name <span className="text-destructive">*</span></label>
                      <input 
                        required 
                        value={form.name} 
                        onChange={(e) => setForm({ ...form, name: e.target.value })} 
                        className="w-full rounded-xl border border-input bg-background py-3 px-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm" 
                        placeholder="John Doe"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground ml-1">Phone Number <span className="text-destructive">*</span></label>
                      <input 
                        required 
                        type="tel" 
                        value={form.phone} 
                        onChange={(e) => setForm({ ...form, phone: e.target.value })} 
                        className="w-full rounded-xl border border-input bg-background py-3 px-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm" 
                        placeholder="10-digit mobile number"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-sm font-medium text-foreground ml-1">Email Address <span className="text-muted-foreground font-normal">(Optional)</span></label>
                      <input 
                        type="email" 
                        value={form.email} 
                        onChange={(e) => setForm({ ...form, email: e.target.value })} 
                        className="w-full rounded-xl border border-input bg-background py-3 px-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm" 
                        placeholder="john@example.com"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-sm font-medium text-foreground ml-1">Your Message <span className="text-destructive">*</span></label>
                      <textarea 
                        required
                        value={form.message} 
                        onChange={(e) => setForm({ ...form, message: e.target.value })} 
                        rows={5} 
                        className="w-full rounded-xl border border-input bg-background py-3 px-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm resize-none" 
                        placeholder="How can we help you today?"
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-primary py-3.5 px-8 font-bold text-primary-foreground shadow-action hover:bg-primary/90 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Column: Info & Map */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Direct Contact Cards */}
            <div className="bg-card rounded-2xl p-6 shadow-card border flex flex-col gap-4">
              <h3 className="font-heading font-bold text-lg text-foreground mb-2">Contact Info</h3>
              {contactMethods.map((item) => (
                <a 
                  key={item.title} 
                  href={item.href} 
                  target={item.href.startsWith("http") ? "_blank" : undefined} 
                  rel="noopener noreferrer" 
                  className="group flex items-center gap-4 p-3 rounded-xl hover:bg-muted transition-colors"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 ${item.color}`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{item.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
                  </div>
                </a>
              ))}
              
              <div className="w-full h-px bg-border my-2"></div>
              
              <div className="flex items-start gap-4 p-3">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Business Hours</p>
                  <p className="text-xs text-muted-foreground mt-1">Open Daily</p>
                  <p className="text-sm font-semibold text-primary mt-0.5">9:30 AM – 8:00 PM</p>
                </div>
              </div>
            </div>

            {/* Map Card */}
            <div className="bg-card rounded-2xl overflow-hidden shadow-card border flex flex-col">
              <div className="p-6 pb-4 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Dealership Location</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    B K College Road, Chikodi, Belgaum – 591201, Karnataka
                  </p>
                </div>
              </div>
              <div className="h-48 w-full bg-muted relative">
                {/* Embedded Map */}
                <iframe 
                  title="Shri Shiddeshwar Automobiles Location" 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3832.259970929837!2d74.5910246!3d16.4278453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baff3a3a41c6d3d%3A0x6b8eb7c5e2d67d71!2sB.K.%20College%20Road%2C%20Chikodi%2C%20Karnataka%20591201!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 grayscale-[20%] contrast-125"
                />
              </div>
              <a 
                href="https://goo.gl/maps/placeholder" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-accent text-accent-foreground text-center py-3.5 font-bold text-sm hover:bg-accent/90 transition-colors flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4" /> Get Directions
              </a>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;