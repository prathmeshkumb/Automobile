import { motion } from "framer-motion";
import { Phone, Navigation } from "lucide-react";
const ActionBar = () => {
    return (<div className="fixed bottom-0 left-0 right-0 p-4 bg-card/80 backdrop-blur-md border-t border-border z-50">
      <div className="max-w-md mx-auto flex gap-3">
        <motion.a href="tel:+919876543210" whileTap={{ scale: 0.96 }} className="flex-1 h-14 bg-primary text-primary-foreground rounded-lg font-bold flex items-center justify-center gap-2 shadow-action active:bg-primary/90 transition-colors">
          <Phone className="w-5 h-5"/>
          Call Now
        </motion.a>
        <motion.a href="https://www.google.com/maps/dir/?api=1&destination=Chikodi+Karnataka" target="_blank" rel="noopener noreferrer" whileTap={{ scale: 0.96 }} className="w-14 h-14 bg-secondary text-secondary-foreground rounded-lg flex items-center justify-center border border-border active:bg-accent transition-colors">
          <Navigation className="w-6 h-6"/>
        </motion.a>
      </div>
    </div>);
};
export default ActionBar;
