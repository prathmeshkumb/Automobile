import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api";
import { motion } from "framer-motion";
import { 
  Search, 
  Filter, 
  PackageOpen, 
  Wrench, 
  Image as ImageIcon,
  AlertCircle,
  CheckCircle2
} from "lucide-react";

const Products = () => {
  const [parts, setParts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/api/spareparts")
      .then((res) => {
        setParts(res.data);
      })
      .catch((err) => console.error("Failed to fetch products", err))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(parts.map((p) => p.category).filter(Boolean)));
    return ["All", ...unique];
  }, [parts]);

  const filtered = useMemo(() => {
    return parts.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesSearch = `${p.name} ${p.description}`.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [parts, search, category]);

  // Helper to format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Framer Motion variants for staggered card loading
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <div className="min-h-screen bg-muted/20 pb-16">
      {/* Hero Banner */}
      <div className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20"></div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24 text-center">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md shadow-lg border border-white/20">
              <Wrench className="h-8 w-8 text-white" />
            </div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-primary-foreground tracking-tight">
              Spare Parts Store
            </h1>
            <p className="mt-4 text-base sm:text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Browse our comprehensive inventory of high-quality 2-wheeler spare parts. Genuine components for optimal performance.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        
        {/* Search & Filter Bar */}
        <div className="bg-card rounded-xl shadow-card border p-4 mb-8 flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search parts by name or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-12 pl-11 pr-4 rounded-lg border bg-background text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm transition-shadow"
            />
          </div>
          <div className="relative w-full sm:w-64 flex-shrink-0">
            <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-12 pl-11 pr-10 appearance-none rounded-lg border bg-background text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm transition-shadow cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-heading font-bold text-xl text-foreground">
            {category === "All" ? "All Components" : `${category} Parts`}
          </h2>
          <p className="text-sm font-medium text-muted-foreground bg-muted px-3 py-1 rounded-full">
            {filtered.length} {filtered.length === 1 ? 'Item' : 'Items'}
          </p>
        </div>

        {/* Product Grid */}
        {loading ? (
          // Skeleton Loader
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="rounded-xl border bg-card p-4 shadow-sm animate-pulse">
                <div className="h-48 w-full rounded-lg bg-gray-200 mb-4"></div>
                <div className="h-4 w-3/4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 w-1/2 bg-gray-200 rounded mb-4"></div>
                <div className="flex justify-between items-center mt-auto">
                  <div className="h-6 w-20 bg-gray-200 rounded"></div>
                  <div className="h-4 w-16 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          // Empty State
          <div className="rounded-xl border bg-card p-12 text-center shadow-sm">
            <PackageOpen className="mx-auto h-16 w-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-foreground mb-2">No Parts Found</h3>
            <p className="text-muted-foreground">
              We couldn't find any spare parts matching your current search or category filter. Try clearing your filters.
            </p>
            <button 
              onClick={() => { setSearch(""); setCategory("All"); }}
              className="mt-6 px-6 py-2 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          // Actual Data
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((p) => (
              <motion.div 
                key={p._id} 
                variants={itemVariants}
                className="group flex flex-col rounded-xl border bg-card p-4 shadow-card hover:shadow-lift transition-all duration-300"
              >
                {/* Image Section */}
                <div className="relative h-48 w-full overflow-hidden rounded-lg bg-muted mb-4">
                  {p.image ? (
                    <img
                      src={`${api.defaults.baseURL}${p.image}`}
                      alt={p.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                      <ImageIcon className="h-10 w-10 opacity-20" />
                    </div>
                  )}
                  {/* Category Badge overlaying the image */}
                  <span className="absolute top-3 left-3 rounded-md bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground shadow-sm">
                    {p.category}
                  </span>
                </div>

                {/* Content Section */}
                <div className="flex flex-col flex-grow">
                  <h3 className="font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors" title={p.name}>
                    {p.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2 min-h-[32px]" title={p.description}>
                    {p.description || "No description available for this part."}
                  </p>
                  
                  {/* Footer (Price & Stock) */}
                  <div className="mt-auto pt-4 flex items-center justify-between border-t mt-4">
                    <span className="text-xl font-bold text-primary font-heading">
                      {formatCurrency(p.price)}
                    </span>
                    
                    {/* Dynamic Stock Indicator */}
                    <div className="flex flex-col items-end">
                      {p.quantity > 5 ? (
                        <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                          <CheckCircle2 className="h-3.5 w-3.5" /> In Stock
                        </span>
                      ) : p.quantity > 0 ? (
                        <span className="flex items-center gap-1 text-xs font-semibold text-orange-500">
                          <AlertCircle className="h-3.5 w-3.5" /> Only {p.quantity} left
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs font-semibold text-red-500">
                          <AlertCircle className="h-3.5 w-3.5" /> Out of Stock
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Products;