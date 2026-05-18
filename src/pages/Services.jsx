import { motion } from "framer-motion";
import { 
  Wrench, 
  Droplet, 
  Disc, 
  BatteryCharging, 
  CircleDot, 
  Zap, 
  Snowflake, 
  Settings, 
  Sparkles,
  PhoneCall,
  MessageCircle
} from "lucide-react";

// I've mapped these to standard Tailwind colors to ensure they pop perfectly 
// alongside your custom CSS variables.
const services = [
  { icon: Wrench, title: "Engine Service", desc: "Complete vehicle engine inspection and tuning.", color: "bg-blue-100 text-blue-600" },
  { icon: Droplet, title: "Oil Change", desc: "Fresh oil, filter replacement, and fluid top-ups.", color: "bg-orange-100 text-orange-600" },
  { icon: Disc, title: "Brake Service", desc: "Brake pads, discs, cables, and brake tuning.", color: "bg-red-100 text-red-600" },
  { icon: BatteryCharging, title: "Battery Replacement", desc: "Battery health check and quick replacement.", color: "bg-green-100 text-green-600" },
  { icon: CircleDot, title: "Tyre Service", desc: "Tyre fitting, balancing, and rotation.", color: "bg-slate-100 text-slate-600" },
  { icon: Zap, title: "Electrical Repair", desc: "Wiring, sensors, switches, and lighting fixes.", color: "bg-yellow-100 text-yellow-600" },
  { icon: Snowflake, title: "AC Service", desc: "Cooling performance check and gas refill.", color: "bg-cyan-100 text-cyan-600" },
  { icon: Settings, title: "General Repair", desc: "Routine maintenance and reliability checks.", color: "bg-indigo-100 text-indigo-600" },
  { icon: Sparkles, title: "Full Service", desc: "Complete end-to-end service package.", color: "bg-purple-100 text-purple-600" },
];

const Services = () => {
  // Staggered animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-muted/20 pb-20">
      
      {/* Hero Header */}
      <div className="relative bg-primary overflow-hidden">
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24 text-center z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
              <Settings className="h-8 w-8 text-white animate-[spin_10s_linear_infinite]" />
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-white">
              Our Services
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Specialized vehicle service, diagnostics, and maintenance performed by our highly experienced technicians.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="-mt-12 sm:-mt-16 relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group bg-card rounded-2xl p-6 shadow-card border hover:shadow-lift transition-all duration-300 hover:-translate-y-1 cursor-default"
            >
              <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-bold text-xl text-foreground group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 relative overflow-hidden rounded-2xl bg-foreground p-8 sm:p-12 text-center text-background shadow-lift"
        >
          {/* Decorative background circle */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl"></div>
          <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl">
              Time for a Service?
            </h2>
            <p className="mt-3 text-base sm:text-lg text-background/80 max-w-xl mx-auto">
              Don't wait until a small issue becomes a big problem. Book an appointment or call us for immediate assistance.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <a 
                href="tel:+919876543210" 
                className="flex items-center justify-center gap-2 w-full sm:w-auto bg-accent text-white px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:bg-accent/90 transition-all duration-300 hover:-translate-y-1 shadow-action"
              >
                <PhoneCall className="w-5 h-5" />
                Call Now
              </a>
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center justify-center gap-2 w-full sm:w-auto bg-green-500 text-white px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:bg-green-600 transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-green-500/30"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;