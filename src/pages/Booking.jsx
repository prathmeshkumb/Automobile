import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "@/lib/api";
import { 
  Calendar, 
  User, 
  Phone, 
  Wrench, 
  CheckCircle2, 
  CalendarClock,
  MessageSquare,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Booking = () => {
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get("service") || "";
  
  const [form, setForm] = useState({
    name: "",
    phone: "",
    serviceRequired: preselected,
    date: "",
    message: "",
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await api.post("/api/bookings", {
        name: form.name,
        phone: form.phone,
        serviceRequired: form.serviceRequired,
        preferredDate: form.date,
        message: form.message,
      });
      setSubmitted(true);
    } catch (error) {
      console.error("Failed to submit booking", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/20 pb-20">
      {/* Hero Header */}
      <div className="relative bg-primary overflow-hidden pb-12">
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        <div className="relative mx-auto max-w-4xl px-4 py-16 sm:py-20 text-center z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
              <CalendarClock className="h-8 w-8 text-white" />
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-white">
              Book a Service
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/80 max-w-xl mx-auto">
              Schedule your 2-wheeler maintenance with our expert technicians. Quick, transparent, and reliable.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Form Container */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <AnimatePresence mode="wait">
          {submitted ? (
            // Success State
            <motion.div 
              key="success" 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              className="bg-card rounded-2xl border p-10 text-center shadow-card"
            >
              <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-50 border-8 border-green-100">
                <CheckCircle2 className="w-12 h-12 text-success" />
              </div>
              <h2 className="font-heading font-extrabold text-3xl text-foreground mb-2">
                Booking Confirmed!
              </h2>
              <p className="text-muted-foreground text-lg max-w-md mx-auto">
                Thank you, <span className="font-semibold text-foreground">{form.name}</span>. We will call you shortly at <span className="font-semibold text-foreground">{form.phone}</span> to confirm your appointment details.
              </p>
              <button 
                onClick={() => { 
                  setSubmitted(false); 
                  setForm({ name: "", phone: "", serviceRequired: "", date: "", message: "" }); 
                }} 
                className="mt-8 inline-flex items-center justify-center rounded-xl bg-primary/10 px-6 py-3 text-sm font-bold text-primary hover:bg-primary/20 transition-colors"
              >
                Book Another Service
              </button>
            </motion.div>
          ) : (
            // Booking Form
            <motion.form 
              key="form" 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              onSubmit={handleSubmit} 
              className="bg-card rounded-2xl p-6 sm:p-8 shadow-card border"
            >
              <div className="mb-6 border-b pb-4">
                <h3 className="text-xl font-bold text-foreground">Service Details</h3>
                <p className="text-sm text-muted-foreground">Fill out the form below to request an appointment.</p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {/* Name */}
                <div className="space-y-1.5 sm:col-span-1">
                  <label className="text-sm font-medium text-foreground ml-1">Full Name <span className="text-destructive">*</span></label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <input 
                      required 
                      value={form.name} 
                      onChange={(e) => setForm({ ...form, name: e.target.value })} 
                      className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm transition-shadow" 
                      placeholder="Enter your name"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-1.5 sm:col-span-1">
                  <label className="text-sm font-medium text-foreground ml-1">Phone Number <span className="text-destructive">*</span></label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <input 
                      required 
                      type="tel" 
                      pattern="[0-9]{10}" 
                      value={form.phone} 
                      onChange={(e) => setForm({ ...form, phone: e.target.value })} 
                      className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm transition-shadow" 
                      placeholder="10-digit mobile number"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                {/* Service */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-sm font-medium text-foreground ml-1">Service Required <span className="text-destructive">*</span></label>
                  <div className="relative">
                    <Wrench className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <select 
                      required 
                      value={form.serviceRequired} 
                      onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })} 
                      className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-10 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm appearance-none cursor-pointer"
                      disabled={isSubmitting}
                    >
                      <option value="" disabled>Select a service from the list</option>
                      {[
                        "Engine Service",
                        "Oil Change",
                        "Brake Service",
                        "Battery Replacement",
                        "Tyre Service",
                        "Electrical Repair",
                        "AC Service",
                        "General Repair",
                        "Full Service",
                      ].map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-sm font-medium text-foreground ml-1">Preferred Date <span className="text-destructive">*</span></label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <input 
                      required 
                      type="date" 
                      value={form.date} 
                      onChange={(e) => setForm({ ...form, date: e.target.value })} 
                      min={new Date().toISOString().split("T")[0]} 
                      className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm cursor-pointer"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-sm font-medium text-foreground ml-1">Message <span className="text-muted-foreground font-normal">(Optional)</span></label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <textarea 
                      value={form.message} 
                      onChange={(e) => setForm({ ...form, message: e.target.value })} 
                      rows={4} 
                      className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm resize-none" 
                      placeholder="Any specific issues or requests?"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent py-3.5 px-4 font-bold text-accent-foreground shadow-action hover:bg-accent/90 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Processing Request...
                    </>
                  ) : (
                    "Schedule Service"
                  )}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Booking;