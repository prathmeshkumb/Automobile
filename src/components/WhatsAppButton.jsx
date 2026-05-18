import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
const WhatsAppButton = () => {
    return (<motion.a href="https://wa.me/919876543210?text=Hi%2C%20I%20am%20interested%20in%20your%20services" target="_blank" rel="noopener noreferrer" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, type: "spring", stiffness: 200 }} className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-success text-primary-foreground rounded-full flex items-center justify-center shadow-lift hover:scale-110 transition-transform" aria-label="Chat on WhatsApp">
      <MessageCircle className="w-6 h-6"/>
    </motion.a>);
};
export default WhatsAppButton;
