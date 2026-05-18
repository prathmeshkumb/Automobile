import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearToken } from "@/lib/auth";
import { 
  LayoutDashboard, 
  Package, 
  CalendarCheck, 
  MessageSquare, 
  LogOut,
  ShieldCheck 
} from "lucide-react";

const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      clearToken();
      navigate("/admin/login");
    }
  };

  // Array to map through links easily
  const navItems = [
    { path: "/admin/dashboard", name: "Dashboard", icon: LayoutDashboard },
    { path: "/admin/spare-parts", name: "Spare Parts", icon: Package },
    { path: "/admin/bookings", name: "Bookings", icon: CalendarCheck },
    { path: "/admin/contacts", name: "Contacts", icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Responsive container: stacks vertically on mobile, 
        side-by-side (flex-row) on medium screens and up 
      */}
      <div className="mx-auto flex max-w-7xl flex-col gap-6 p-4 md:flex-row md:p-6 lg:p-8">
        
        {/* Sidebar */}
        <aside className="flex w-full shrink-0 flex-col rounded-xl border bg-card p-5 shadow-card md:sticky md:top-8 md:h-[calc(100vh-4rem)] md:w-64">
          
          {/* Brand Header */}
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div className="overflow-hidden">
              <h2 className="truncate text-lg font-bold leading-tight text-foreground font-heading">
                Admin Panel
              </h2>
              <p className="truncate text-xs text-muted-foreground">
                Shri Shiddeshwar
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-1 flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => `
                  flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200
                  ${isActive 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }
                `}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Logout Section at the Bottom */}
          <div className="mt-auto pt-4 border-t">
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-red-50 hover:text-red-600 transition-colors"
            >
              <LogOut className="h-4 w-4 shrink-0" />
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        {/* min-w-0 prevents flexbox overflow issues with tables */}
        <main className="flex-1 min-w-0 rounded-xl border bg-card shadow-card overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
