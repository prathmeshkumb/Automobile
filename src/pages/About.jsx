import { 
  Shield, 
  Award, 
  Users, 
  Target, 
  CheckCircle, 
  Wrench,
  ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";
// import heroImage from "@/assets/hero-exterior.jpg"; // Swap this back in when ready!

const About = () => {
  // Animation variants for staggered lists
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-muted/20 pb-20">
      {/* Hero Section */}
      <div className="relative h-[40vh] min-h-[300px] w-full overflow-hidden">
        {/* Replace the src below with your {heroImage} */}
        <img 
          src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2070&auto=format&fit=crop" 
          alt="Shri Shiddeshwar Automobiles Storefront" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gray-900/70"></div>
        
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-4">
              <Award className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">Trusted Since 2011</span>
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              About Us
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        
        {/* Our Story - Split Layout */}
        <div className="bg-card rounded-2xl shadow-card p-6 sm:p-10 border mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-2">Our Story</h2>
                <h3 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground leading-tight">
                  Driving Excellence in <span className="text-primary">Chikodi</span>
                </h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Established in 2011, Shri Shiddeshwar Automobiles has been a cornerstone of the automotive industry in Belgaum. With over 15 years of dedicated experience, we have built an unbreakable reputation for reliability, absolute transparency, and exceptional customer service.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We specialize exclusively in 2-wheeler service and authentic spare parts. Whether you need routine maintenance, complex diagnostics, or genuine replacements, our expert mechanics provide the trusted guidance required to keep your bike running perfectly.
              </p>
              
              <div className="pt-4 flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="font-heading font-extrabold text-3xl text-foreground">15+</span>
                  <span className="text-sm font-medium text-muted-foreground">Years Experience</span>
                </div>
                <div className="h-10 w-px bg-border"></div>
                <div className="flex flex-col">
                  <span className="font-heading font-extrabold text-3xl text-foreground">10k+</span>
                  <span className="text-sm font-medium text-muted-foreground">Bikes Serviced</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              viewport={{ once: true }}
              className="relative h-64 sm:h-80 lg:h-full min-h-[300px] rounded-xl overflow-hidden shadow-inner"
            >
              <img 
                src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=2115&auto=format&fit=crop" 
                alt="Mechanic working on a motorcycle" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-lg text-white flex items-center gap-3">
                <Wrench className="w-8 h-8 text-primary shrink-0" />
                <p className="text-sm font-medium leading-tight">State-of-the-art diagnostic tools & expert technicians.</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Core Values Grid */}
        <div className="text-center mb-10">
          <h2 className="font-heading font-extrabold text-3xl text-foreground">Our Core Values</h2>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">The principles that have guided us for over a decade.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { icon: Shield, title: "Trust & Transparency", desc: "Honest, upfront pricing with absolutely no hidden charges.", color: "bg-blue-100 text-blue-600" },
            { icon: Award, title: "Quality Assured", desc: "Every spare part and service is strictly quality-checked.", color: "bg-orange-100 text-orange-600" },
            { icon: Users, title: "Customer First", desc: "Dedicated support before, during, and after your service.", color: "bg-green-100 text-green-600" },
            { icon: Target, title: "One-Stop Solution", desc: "Service, parts, and deep diagnostics all under one roof.", color: "bg-purple-100 text-purple-600" },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-xl p-8 shadow-card border hover:shadow-lift transition-all duration-300 text-center"
            >
              <div className={`mx-auto w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}>
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-bold text-lg text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us - Grid Layout */}
        <div className="bg-primary rounded-3xl p-8 sm:p-12 shadow-action text-white overflow-hidden relative">
          {/* Decorative background graphics */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full bg-black/10 blur-3xl"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
            <div className="lg:col-span-1">
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl mb-4">Why Choose Us?</h2>
              <p className="text-primary-foreground/80 text-lg mb-6">
                Discover why thousands of riders trust us with their vehicles every single year.
              </p>
              <button className="bg-accent text-white px-6 py-3 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-accent/90 transition-colors">
                Book a Service <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {[
                "15+ years of 2-wheeler service expertise",
                "State-of-the-art service workshop",
                "100% Genuine spare parts guarantee",
                "Transparent pricing & clear estimates",
                "Highly skilled & certified technicians",
                "Quick turnaround & delivery times",
              ].map((item) => (
                <motion.div 
                  key={item} 
                  variants={itemVariants}
                  className="flex items-start gap-3 bg-black/10 rounded-xl p-4 backdrop-blur-sm border border-white/10"
                >
                  <CheckCircle className="w-6 h-6 text-accent shrink-0" />
                  <p className="text-sm sm:text-base font-medium leading-tight pt-0.5">{item}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;