import { motion } from "framer-motion";
import workshopImg from "@/assets/workshop-1.jpg";
import showroomImg from "@/assets/showroom-1.jpg";
import partsImg from "@/assets/parts-1.jpg";
import heroImg from "@/assets/hero-exterior.jpg";
const images = [
    { src: heroImg, alt: "Service Center Exterior", category: "Storefront" },
    { src: showroomImg, alt: "Reception & Customer Area", category: "Storefront" },
    { src: workshopImg, alt: "Service Workshop", category: "Workshop" },
    { src: partsImg, alt: "2-Wheeler Spare Parts Inventory", category: "Parts" },
    { src: workshopImg, alt: "Engine Repair Bay", category: "Workshop" },
    { src: showroomImg, alt: "Service Desk", category: "Storefront" },
];
const Gallery = () => {
    return (<div className="min-h-screen bg-background">
      <div className="bg-primary py-16 px-4 text-center">
        <h1 className="font-heading font-bold text-3xl text-primary-foreground">Gallery</h1>
        <p className="mt-2 text-sm text-primary-foreground/80">Take a virtual tour of our facility</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, i) => (<motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="relative group rounded-lg overflow-hidden shadow-card aspect-[4/3]">
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy"/>
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-end">
                <div className="p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs bg-primary px-2 py-1 rounded text-primary-foreground font-medium">{img.category}</span>
                  <p className="text-primary-foreground text-sm font-semibold mt-1">{img.alt}</p>
                </div>
              </div>
            </motion.div>))}
        </div>
      </div>
    </div>);
};
export default Gallery;
