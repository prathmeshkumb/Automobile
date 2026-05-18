import { useEffect, useState } from "react";
import api from "@/lib/api";
import { 
  MessageSquare, 
  Trash2, 
  User, 
  Phone, 
  Mail, 
  AlignLeft 
} from "lucide-react";

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadContacts = async () => {
    try {
      const res = await api.get("/api/contacts");
      setContacts(res.data);
    } catch (error) {
      console.error("Failed to load contacts", error);
    }
  };

  useEffect(() => {
    loadContacts().finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/api/contacts/${id}`, { status });
      await loadContacts();
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  const deleteContact = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    try {
      await api.delete(`/api/contacts/${id}`);
      await loadContacts();
    } catch (error) {
      console.error("Failed to delete contact", error);
    }
  };

  // Helper function for color-coded status dropdowns
  const getStatusColor = (status) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800 border-blue-200 focus:ring-blue-500";
      case "replied":
        return "bg-green-100 text-green-800 border-green-200 focus:ring-green-500";
      case "closed":
        return "bg-gray-100 text-gray-800 border-gray-200 focus:ring-gray-500";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-success">
          <MessageSquare className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold font-heading text-foreground">
            Contact Messages
          </h1>
          <p className="mt-1 text-muted-foreground">
            Manage inquiries and messages from the contact form.
          </p>
        </div>
      </div>

      {/* Table Card */}
      <div className="rounded-xl border bg-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-muted text-muted-foreground border-b font-heading uppercase text-xs tracking-wider">
              <tr>
                <th className="p-4 font-semibold">Sender Details</th>
                <th className="p-4 font-semibold">Contact Info</th>
                <th className="p-4 font-semibold">Message Preview</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                // Loading Skeleton
                [...Array(4)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="p-4"><div className="h-4 w-32 bg-gray-200 rounded"></div></td>
                    <td className="p-4"><div className="h-4 w-40 bg-gray-200 rounded"></div></td>
                    <td className="p-4"><div className="h-4 w-48 bg-gray-200 rounded"></div></td>
                    <td className="p-4"><div className="h-8 w-28 bg-gray-200 rounded-full"></div></td>
                    <td className="p-4 text-center"><div className="h-8 w-8 bg-gray-200 rounded mx-auto"></div></td>
                  </tr>
                ))
              ) : contacts.length === 0 ? (
                // Empty State
                <tr>
                  <td colSpan="5" className="p-8 text-center text-muted-foreground">
                    <MessageSquare className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                    <p className="text-lg font-medium">No messages yet</p>
                    <p className="text-sm">Inquiries from your website will appear here.</p>
                  </td>
                </tr>
              ) : (
                // Data Rows
                contacts.map((c) => (
                  <tr key={c._id} className="hover:bg-muted/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-2 font-medium text-foreground">
                        <User className="h-4 w-4 text-gray-400" />
                        {c.name}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1 text-muted-foreground">
                        {c.phone && (
                          <span className="flex items-center gap-2">
                            <Phone className="h-3.5 w-3.5" /> {c.phone}
                          </span>
                        )}
                        {c.email && (
                          <span className="flex items-center gap-2 text-xs">
                            <Mail className="h-3.5 w-3.5" /> {c.email}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-foreground max-w-xs" title={c.message}>
                        <AlignLeft className="h-4 w-4 text-gray-400 flex-shrink-0" />
                        <span className="truncate">{c.message}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <select
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wider outline-none transition-colors cursor-pointer ${getStatusColor(c.status)}`}
                        value={c.status}
                        onChange={(e) => updateStatus(c._id, e.target.value)}
                      >
                        <option value="new">New</option>
                        <option value="replied">Replied</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                    <td className="p-4 text-center">
                      <button 
                        className="inline-flex h-8 w-8 items-center justify-center rounded text-muted-foreground hover:bg-red-50 hover:text-red-600 transition-colors"
                        onClick={() => deleteContact(c._id)}
                        title="Delete Message"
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

export default AdminContacts;