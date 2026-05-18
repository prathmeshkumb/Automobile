import { useEffect, useState } from "react";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Shield, 
  Award, 
  Users, 
  ThumbsUp,
  Settings,
  Disc,
  Zap,
  Circle,
  Image as ImageIcon
} from "lucide-react";
import { motion } from "framer-motion";
import api from "@/lib/api";

const stats = [
  { icon: Shield, value: "15+", label: "Years Experience" },
  { icon: Award, value: "1200+", label: "Spare Parts Available" },
  { icon: Users, value: "10k+", label: "Happy Customers" },
  { icon: ThumbsUp, value: "4.8★", label: "Google Rating" },
];

const categories = [
  { icon: Settings, title: "Engine Parts", desc: "Pistons, cylinders, gaskets & more", color: "bg-blue-100 text-blue-600" },
  { icon: Disc, title: "Brake Parts", desc: "Pads, discs, cables, master kits", color: "bg-red-100 text-red-600" },
  { icon: Zap, title: "Electrical Parts", desc: "Wiring, bulbs, switches, sensors", color: "bg-yellow-100 text-yellow-600" },
  { icon: Circle, title: "Tyres", desc: "2-wheeler tyres & tubes", color: "bg-green-100 text-green-600" },
];

const Index = () => {
  const [featuredParts, setFeaturedParts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    api
      .get("/api/spareparts")
      .then((res) => {
        if (!mounted) return;
        setFeaturedParts(res.data.slice(0, 4));
      })
      .catch((err) => {
        console.error("Failed to load featured parts", err);
        if (mounted) setFeaturedParts([]);
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  // Helper to format currency accurately
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-muted/20">
      <HeroSection />

      {/* Stats Section (Overlapping Hero) */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 relative -mt-12 z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-card rounded-xl p-6 shadow-lift border text-center transition-transform hover:-translate-y-1"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4 text-primary">
                  <stat.icon className="w-6 h-6" />
                </div>
                <p className="font-heading font-extrabold text-3xl text-foreground">{stat.value}</p>
                <p className="text-sm font-medium text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
            <div>
              <h2 className="font-heading font-bold text-3xl text-foreground">Spare Parts Available</h2>
              <p className="text-muted-foreground mt-2">Comprehensive inventory for all major 2-wheeler brands.</p>
            </div>
            <Link to="/products" className="group text-sm bg-white border border-border text-foreground px-4 py-2.5 rounded-lg font-semibold flex items-center gap-2 hover:bg-muted transition-colors shadow-sm">
              View All Categories <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-card border hover:shadow-lift transition-all group cursor-pointer"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl mb-5 ${c.color} transition-transform group-hover:scale-110 group-hover:-rotate-3`}>
                  <c.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg text-foreground">{c.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Spare Parts (Dynamic API Fetch) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-y">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
            <div>
              <h2 className="font-heading font-bold text-3xl text-foreground">Featured Components</h2>
              <p className="text-muted-foreground mt-2">Top-tier parts recommended by our mechanics.</p>
            </div>
            <Link to="/products" className="group text-sm bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-action">
              Browse Store <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading ? (
              // Loading Skeletons
              [...Array(4)].map((_, i) => (
                <div key={i} className="rounded-2xl border bg-card p-4 shadow-sm animate-pulse">
                  <div className="h-48 w-full rounded-xl bg-gray-200 mb-4"></div>
                  <div className="h-5 w-3/4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 w-1/2 bg-gray-200 rounded mb-6"></div>
                  <div className="h-6 w-20 bg-gray-200 rounded"></div>
                </div>
              ))
            ) : featuredParts.length === 0 ? (
              // Empty State
              <div className="col-span-full py-12 text-center border-2 border-dashed rounded-2xl bg-muted/30">
                <Settings className="mx-auto h-12 w-12 text-muted-foreground/50 mb-3" />
                <p className="text-lg font-medium text-foreground">No featured parts currently available.</p>
                <p className="text-sm text-muted-foreground">Please check back later or browse the full store.</p>
              </div>
            ) : (
              // Dynamic Product Cards
              featuredParts.map((p, i) => (
                <motion.div
                  key={p._id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex flex-col bg-card rounded-2xl overflow-hidden shadow-card border hover:shadow-lift transition-all duration-300"
                >
                  {/* Image Container */}
                  <div className="h-48 w-full bg-muted relative overflow-hidden shrink-0">
                    {p.image ? (
                      <img
                        src={`${api.defaults.baseURL}${p.image}`}
                        alt={p.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground bg-gray-50">
                        <ImageIcon className="h-8 w-8 mb-2 opacity-50" />
                        <span className="text-xs font-medium">No Image</span>
                      </div>
                    )}
                    {/* Floating Category Badge */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-foreground text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                      {p.category || "2-Wheeler"}
                    </div>
                  </div>
                  
                  {/* Content Area */}
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="font-bold text-lg text-foreground leading-tight group-hover:text-primary transition-colors line-clamp-1" title={p.name}>
                      {p.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2 flex-grow" title={p.description}>
                      {p.description || "Premium quality replacement part."}
                    </p>
                    
                    {/* Price & Action Row */}
                    <div className="mt-5 pt-4 border-t flex items-center justify-between">
                      <div className="font-extrabold text-lg text-primary">
                        {formatCurrency(p.price)}
                      </div>
                      <Link to="/contact" className="text-xs font-bold text-foreground hover:text-primary transition-colors flex items-center gap-1">
                        Inquire <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>

      <ServicesSection />
      <ContactSection />
    </div>
  );
};

export default Index;