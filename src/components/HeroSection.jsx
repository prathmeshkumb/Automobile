import { motion } from "framer-motion";
import heroImage from "@/assets/hero-section.png";
import { MapPin, Clock, Star, ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const StatusBadge = () => {
  const now = new Date();
  const hour = now.getHours();
  const minutes = now.getMinutes();
  const timeInMinutes = hour * 60 + minutes;
  
  // 9:30 AM = 570 mins, 8:00 PM = 1200 mins. Open Monday-Sunday.
  const isOpen = timeInMinutes >= 570 && timeInMinutes < 1200;

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md border ${
      isOpen 
        ? "bg-green-500/20 border-green-400/30 text-green-300" 
        : "bg-white/10 border-white/20 text-gray-300"
    }`}>
      {isOpen && (
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
        </span>
      )}
      <span className="text-xs font-bold uppercase tracking-wider">
        {isOpen ? "Open Now" : "Opens at 9:30 AM"}
      </span>
    </div>
  );
};

const HeroSection = () => {
  // Framer Motion variants for a smooth, staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="relative w-full">
      {/* Background Image & Gradient Overlay */}
      <div className="relative h-[80vh] min-h-[550px] max-h-[750px] w-full overflow-hidden">
        <img 
          src={heroImage} 
          alt="Shri Shiddeshwar Automobiles Showroom" 
          className="w-full h-full object-cover object-center scale-105" // Slight scale prevents edge clipping
        />
        {/* Richer gradient for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent" />

        {/* Main Content */}
        <div className="absolute inset-0 mx-auto flex max-w-7xl items-center px-6 lg:px-8">
          <motion.div 
            className="max-w-2xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <StatusBadge />
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="mt-6 font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight tracking-tight"
            >
              Shri Shiddeshwar
              <span className="block text-primary mt-1">Automobiles</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="mt-4 text-gray-300 text-base sm:text-lg max-w-xl leading-relaxed"
            >
              Your trusted partner in Chikodi since 2011. Browse our premier selection of vehicles, schedule a test drive, and experience top-tier service.
            </motion.p>

            {/* Trust Indicators */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 mt-6">
              <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-bold text-white">4.8/5</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-gray-300">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>15+ Years Experience</span>
              </div>
            </motion.div>

            {/* Call to Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-8">
              <Link 
                to="/products" 
                className="group bg-accent text-white px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base flex items-center gap-2 hover:bg-accent/90 transition-all duration-300 hover:-translate-y-1 shadow-action"
              >
                View Products 
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link 
                to="/booking" 
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:bg-white/20 transition-all duration-300 hover:-translate-y-1"
              >
                Book Test Drive
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Info Bar at the Bottom */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-gray-900/60 backdrop-blur-lg"
        >
          <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 lg:px-8 text-sm text-gray-300 font-medium">
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
              <MapPin className="w-4 h-4 text-primary" />
              B K College Road, Chikodi, Belgaum
            </span>
            <span className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
              <Clock className="w-4 h-4 text-primary" />
              Open Daily: 9:30 AM – 8:00 PM
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;