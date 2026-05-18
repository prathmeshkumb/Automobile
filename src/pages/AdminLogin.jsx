import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "@/lib/api";
import { setToken } from "@/lib/auth";
import { Mail, Lock, ShieldCheck, Loader2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors
    setIsLoading(true);

    try {
      const res = await api.post("/api/auth/login", { email, password });
      setToken(res.data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      setError("Invalid email or password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4 relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] h-96 w-96 rounded-full bg-primary/10 blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-10%] h-96 w-96 rounded-full bg-accent/10 blur-3xl"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md rounded-2xl border bg-card p-8 shadow-lift"
      >
        {/* Brand Header */}
        <div className="mb-8 text-center flex flex-col items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4 shadow-sm">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h2 className="font-heading text-2xl font-extrabold text-foreground">
            Admin Portal
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to manage Shri Shiddeshwar Automobiles
          </p>
        </div>

        {/* Error Message Alert */}
        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: "auto" }}
            className="mb-6 flex items-center gap-3 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-600"
          >
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p>{error}</p>
          </motion.div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email Input */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                className="w-full rounded-xl border bg-background py-3 pl-11 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm transition-shadow"
                type="email"
                placeholder="admin@example.com"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                className="w-full rounded-xl border bg-background py-3 pl-11 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm transition-shadow"
                type="password"
                placeholder="••••••••"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                required
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Submit Button */}
          <button 
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-3 px-4 font-bold text-primary-foreground shadow-action hover:opacity-90 transition-all active:scale-[0.98] mt-2 disabled:opacity-70 disabled:cursor-not-allowed" 
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Signing in...
              </>
            ) : (
              "Login to Dashboard"
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;