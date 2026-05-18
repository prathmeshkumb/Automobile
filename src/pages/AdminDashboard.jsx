import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Package, CalendarCheck, Users, Activity } from "lucide-react";

const AdminDashboard = () => {
  const [stats, setStats] = useState({ spareParts: 0, bookings: 0, contacts: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const [partsRes, bookingsRes, contactsRes] = await Promise.all([
          api.get("/api/spareparts"),
          api.get("/api/bookings"),
          api.get("/api/contacts"),
        ]);

        if (mounted) {
          setStats({
            spareParts: partsRes.data.length,
            bookings: bookingsRes.data.length,
            contacts: contactsRes.data.length,
          });
        }
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, []);

  // Helper component for the stat cards to keep the code clean
  const StatCard = ({ title, value, icon: Icon, colorClass }) => (
    <div className="bg-card rounded-xl border p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          {loading ? (
            <div className="mt-2 h-8 w-16 animate-pulse rounded bg-gray-200"></div>
          ) : (
            <h3 className="mt-1 text-3xl font-bold text-foreground font-heading">
              {value}
            </h3>
          )}
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-full ${colorClass}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 md:p-8">
      {/* Header Section */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-heading text-foreground">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-muted-foreground flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary" />
            Overview of your spare parts operations
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Spare Parts"
          value={stats.spareParts}
          icon={Package}
          colorClass="bg-blue-100 text-primary"
        />
        <StatCard
          title="Test Drive Bookings"
          value={stats.bookings}
          icon={CalendarCheck}
          colorClass="bg-orange-100 text-accent" // Uses Accent Orange
        />
        <StatCard
          title="Customer Contacts"
          value={stats.contacts}
          icon={Users}
          colorClass="bg-green-100 text-success" // Uses Success Green
        />
      </div>

      {/* Optional: Add a placeholder for future charts or recent activity below */}
      <div className="mt-8 rounded-xl border bg-card p-6 shadow-card min-h-[300px] flex items-center justify-center text-muted-foreground">
        <p>Recent Activity / Charts Area (Coming Soon)</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
