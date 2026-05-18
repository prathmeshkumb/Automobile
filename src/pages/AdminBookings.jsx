import { useEffect, useState } from "react";
import api from "@/lib/api";
import { 
  CalendarClock, 
  Trash2, 
  User, 
  Phone, 
  Mail, 
  Calendar as CalendarIcon 
} from "lucide-react";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    try {
      const res = await api.get("/api/bookings");
      setBookings(res.data);
    } catch (error) {
      console.error("Failed to load bookings", error);
    }
  };

  useEffect(() => {
    loadBookings().finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/api/bookings/${id}`, { status });
      await loadBookings();
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const deleteBooking = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      await api.delete(`/api/bookings/${id}`);
      await loadBookings();
    } catch (error) {
      console.error("Failed to delete booking", error);
    }
  };

  // Helper function to color-code the dropdowns
  const getStatusColor = (status) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800 border-blue-200 focus:ring-blue-500";
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200 focus:ring-green-500";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200 focus:ring-red-500";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-accent">
          <CalendarClock className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold font-heading text-foreground">
            Service Bookings
          </h1>
          <p className="mt-1 text-muted-foreground">
            Review and manage service booking requests.
          </p>
        </div>
      </div>

      {/* Table Card */}
      <div className="rounded-xl border bg-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-muted text-muted-foreground border-b font-heading uppercase text-xs tracking-wider">
              <tr>
                <th className="p-4 font-semibold">Customer Details</th>
                <th className="p-4 font-semibold">Contact Info</th>
                <th className="p-4 font-semibold">Service</th>
                <th className="p-4 font-semibold">Preferred Date</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                // Loading Skeleton
                [...Array(3)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="p-4"><div className="h-4 w-32 bg-gray-200 rounded"></div></td>
                    <td className="p-4"><div className="h-4 w-40 bg-gray-200 rounded"></div></td>
                    <td className="p-4"><div className="h-4 w-28 bg-gray-200 rounded"></div></td>
                    <td className="p-4"><div className="h-4 w-24 bg-gray-200 rounded"></div></td>
                    <td className="p-4"><div className="h-8 w-28 bg-gray-200 rounded-full"></div></td>
                    <td className="p-4 text-center"><div className="h-8 w-8 bg-gray-200 rounded mx-auto"></div></td>
                  </tr>
                ))
              ) : bookings.length === 0 ? (
                // Empty State
                <tr>
                  <td colSpan="6" className="p-8 text-center text-muted-foreground">
                    <CalendarClock className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                    <p className="text-lg font-medium">No bookings yet</p>
                    <p className="text-sm">When customers book services, they will appear here.</p>
                  </td>
                </tr>
              ) : (
                // Data Rows
                bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-muted/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-2 font-medium text-foreground">
                        <User className="h-4 w-4 text-gray-400" />
                        {b.name}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1 text-muted-foreground">
                        <span className="flex items-center gap-2">
                          <Phone className="h-3.5 w-3.5" /> {b.phone}
                        </span>
                        {b.email && (
                          <span className="flex items-center gap-2 text-xs">
                            <Mail className="h-3.5 w-3.5" /> {b.email}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-foreground">{b.serviceRequired || "Not specified"}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-foreground">
                        <CalendarIcon className="h-4 w-4 text-primary" />
                        {b.preferredDate ? new Date(b.preferredDate).toLocaleDateString() : "Not specified"}
                      </div>
                    </td>
                    <td className="p-4">
                      <select
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider outline-none transition-colors cursor-pointer ${getStatusColor(b.status)}`}
                        value={b.status}
                        onChange={(e) => updateStatus(b._id, e.target.value)}
                      >
                        <option value="new">New</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="p-4 text-center">
                      <button 
                        className="inline-flex h-8 w-8 items-center justify-center rounded text-muted-foreground hover:bg-red-50 hover:text-red-600 transition-colors"
                        onClick={() => deleteBooking(b._id)}
                        title="Delete Booking"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminBookings;
