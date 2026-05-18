import { motion } from "framer-motion";
import { Wrench, Droplet, Disc, BatteryCharging, CircleDot, Zap, Snowflake, Settings, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
const services = [
    { icon: Wrench, title: "Engine Service", desc: "Complete engine inspection and tuning" },
    { icon: Droplet, title: "Oil Change", desc: "Fresh oil & filter replacement" },
    { icon: Disc, title: "Brake Service", desc: "Pads, discs, and brake tuning" },
    { icon: BatteryCharging, title: "Battery Replacement", desc: "Quick battery check and replacement" },
    { icon: CircleDot, title: "Tyre Service", desc: "Tyre fitting, balance, and rotation" },
    { icon: Zap, title: "Electrical Repair", desc: "Wiring, sensors, and lighting fixes" },
    { icon: Snowflake, title: "AC Service", desc: "Cooling performance and gas refill" },
    { icon: Settings, title: "General Repair", desc: "Routine maintenance and fixes" },
    { icon: Sparkles, title: "Full Service", desc: "End-to-end 2-wheeler service package" },
];
const ServicesSection = () => {
    return (<section className="py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-heading font-bold text-2xl text-foreground">Our Services</h2>
          <p className="text-sm text-muted-foreground mt-2">Comprehensive automotive solutions under one roof</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3">
          {services.map((service, i) => (<motion.div key={service.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.05 }} className="bg-card rounded-lg p-4 shadow-card hover:shadow-lift transition-shadow duration-200 text-center">
              <service.icon className="w-6 h-6 text-primary mx-auto mb-2"/>
              <h3 className="text-sm font-semibold text-foreground">{service.title}</h3>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{service.desc}</p>
            </motion.div>))}
        </div>
        <div className="text-center mt-6">
          <Link to="/services" className="text-sm text-primary font-semibold hover:underline">
            View All Services →
          </Link>
        </div>
      </div>
    </section>);
};
export default ServicesSection;
