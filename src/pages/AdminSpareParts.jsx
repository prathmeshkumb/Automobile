import { useEffect, useState } from "react";
import api from "@/lib/api";
import { 
  Wrench, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Plus, 
  X, 
  Image as ImageIcon,
  UploadCloud,
  Package
} from "lucide-react";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  quantity: "",
  category: "",
  image: null,
};

const AdminSpareParts = () => {
  const [parts, setParts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState("");
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const loadParts = async () => {
    try {
      const res = await api.get("/api/spareparts");
      setParts(res.data);
    } catch (error) {
      console.error("Failed to load spare parts", error);
    }
  };

  useEffect(() => {
    loadParts().finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setForm((prev) => ({ ...prev, image: file }));
    setPreview(file ? URL.createObjectURL(file) : "");
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setPreview("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = new FormData();
    payload.append("name", form.name);
    payload.append("description", form.description);
    payload.append("price", form.price);
    payload.append("quantity", form.quantity);
    payload.append("category", form.category);
    if (form.image) payload.append("image", form.image);

    try {
      if (editingId) {
        await api.put(`/api/spareparts/${editingId}`, payload, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("/api/spareparts", payload, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      resetForm();
      await loadParts();
    } catch (error) {
      console.error("Failed to save spare part", error);
    }
  };

  const handleEdit = (part) => {
    setEditingId(part._id);
    setForm({
      name: part.name || "",
      description: part.description || "",
      price: part.price ?? "",
      quantity: part.quantity ?? "",
      category: part.category || "",
      image: null,
    });
    setPreview(part.image ? `${api.defaults.baseURL}${part.image}` : "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this spare part?")) return;
    try {
      await api.delete(`/api/spareparts/${id}`);
      await loadParts();
    } catch (error) {
      console.error("Failed to delete spare part", error);
    }
  };

  // Format price helper
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const categories = ["All", ...Array.from(new Set(parts.map((p) => p.category).filter(Boolean)))];
  const filteredParts = parts.filter((p) => {
    const matchesCategory = filterCategory === "All" || p.category === filterCategory;
    const matchesSearch = `${p.name} ${p.description}`.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-accent">
          <Wrench className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold font-heading text-foreground">
            Spare Parts
          </h1>
          <p className="mt-1 text-muted-foreground">
            Add, update, and manage your 2-wheeler inventory.
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div className="mb-8 rounded-xl border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-lift">
        <div className="mb-4 flex items-center justify-between border-b pb-4">
          <h2 className="text-xl font-semibold font-heading text-foreground flex items-center gap-2">
            {editingId ? <Edit className="h-5 w-5 text-accent" /> : <Plus className="h-5 w-5 text-primary" />}
            {editingId ? "Edit Spare Part" : "Add New Part"}
          </h2>
          {editingId && (
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-accent">
              Editing Mode
            </span>
          )}
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-1 lg:col-span-2">
            <label className="text-sm font-medium text-foreground">Part Name <span className="text-destructive">*</span></label>
            <input
              className="w-full rounded-lg border bg-background px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              name="name"
              placeholder="e.g. Front Disc Brake Set"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground">Category <span className="text-destructive">*</span></label>
            <input
              className="w-full rounded-lg border bg-background px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              name="category"
              placeholder="e.g. Engine, Brakes, Tyres"
              value={form.category}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground">Price (₹) <span className="text-destructive">*</span></label>
            <input
              className="w-full rounded-lg border bg-background px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              name="price"
              placeholder="e.g. 1450"
              value={form.price}
              onChange={handleChange}
              type="number"
              min="0"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground">Quantity <span className="text-destructive">*</span></label>
            <input
              className="w-full rounded-lg border bg-background px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              name="quantity"
              placeholder="Stock amount"
              value={form.quantity}
              onChange={handleChange}
              type="number"
              min="0"
              required
            />
          </div>

          <div className="space-y-1 lg:col-span-3">
            <label className="text-sm font-medium text-foreground">Description</label>
            <textarea
              className="w-full rounded-lg border bg-background px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary min-h-[80px]"
              name="description"
              placeholder="Detailed part description..."
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="lg:col-span-3 space-y-1">
            <label className="text-sm font-medium text-foreground">Product Image</label>
            <div className="flex items-center gap-4 mt-2">
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-gray-300 bg-muted/30 px-6 py-4 hover:bg-muted transition-colors w-full sm:w-auto">
                <UploadCloud className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Click to upload image</span>
                <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              </label>
              {preview && (
                <div className="relative h-16 w-16 overflow-hidden rounded-lg border shadow-sm flex-shrink-0">
                  <img src={preview} alt="Preview" className="h-full w-full object-cover" />
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 lg:col-span-3">
            <div className="ml-auto flex gap-2">
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                >
                  <X className="h-4 w-4" /> Cancel
                </button>
              )}
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity shadow-action"
              >
                {editingId ? <Edit className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                {editingId ? "Update Part" : "Add Part"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Search and Filter Row */}
      <div className="mb-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            className="w-full rounded-lg border bg-card py-2.5 pl-9 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
            placeholder="Search parts by name or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="relative w-full sm:w-64 flex-shrink-0">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <select
            className="w-full appearance-none rounded-lg border bg-card py-2.5 pl-9 pr-8 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary shadow-sm cursor-pointer"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table Card */}
      <div className="rounded-xl border bg-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-muted text-muted-foreground border-b font-heading uppercase text-xs tracking-wider">
              <tr>
                <th className="p-4 font-semibold w-16 text-center">Image</th>
                <th className="p-4 font-semibold">Part Info</th>
                <th className="p-4 font-semibold">Category</th>
                <th className="p-4 font-semibold text-right">Price</th>
                <th className="p-4 font-semibold text-center">Stock</th>
                <th className="p-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                // Loading Skeleton
                [...Array(3)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="p-4"><div className="h-12 w-12 mx-auto bg-gray-200 rounded-lg"></div></td>
                    <td className="p-4"><div className="h-4 w-40 bg-gray-200 rounded"></div></td>
                    <td className="p-4"><div className="h-6 w-24 bg-gray-200 rounded-full"></div></td>
                    <td className="p-4"><div className="h-4 w-16 bg-gray-200 rounded ml-auto"></div></td>
                    <td className="p-4"><div className="h-4 w-8 mx-auto bg-gray-200 rounded"></div></td>
                    <td className="p-4"><div className="h-8 w-20 mx-auto bg-gray-200 rounded"></div></td>
                  </tr>
                ))
              ) : filteredParts.length === 0 ? (
                // Empty State
                <tr>
                  <td colSpan="6" className="p-8 text-center text-muted-foreground">
                    <Package className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                    <p className="text-lg font-medium">No spare parts found</p>
                    <p className="text-sm">Try adjusting your search or add a new part above.</p>
                  </td>
                </tr>
              ) : (
                // Data Rows
                filteredParts.map((p) => (
                  <tr key={p._id} className="hover:bg-muted/50 transition-colors">
                    <td className="p-4">
                      {p.image ? (
                        <div className="mx-auto h-12 w-12 overflow-hidden rounded-lg border bg-white shadow-sm">
                          <img
                            src={`${api.defaults.baseURL}${p.image}`}
                            alt={p.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border bg-gray-50 text-gray-400">
                          <ImageIcon className="h-5 w-5" />
                        </div>
                      )}
                    </td>
                    <td className="p-4">
                      <p className="font-semibold text-foreground">{p.name}</p>
                      <p className="text-xs text-muted-foreground truncate max-w-[200px]" title={p.description}>
                        {p.description || "No description"}
                      </p>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 border border-blue-200">
                        {p.category}
                      </span>
                    </td>
                    <td className="p-4 text-right font-bold text-primary">
                      {formatCurrency(p.price)}
                    </td>
                    <td className="p-4 text-center">
                      <span className={`inline-flex items-center justify-center rounded-full h-7 w-7 text-xs font-bold ${
                        p.quantity > 5 ? 'bg-green-100 text-green-700' : 
                        p.quantity > 0 ? 'bg-orange-100 text-orange-700' : 
                        'bg-red-100 text-red-700'
                      }`}>
                        {p.quantity}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(p)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded border bg-white text-muted-foreground hover:border-primary hover:text-primary transition-colors shadow-sm"
                          title="Edit Part"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(p._id)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded border bg-white text-muted-foreground hover:border-red-500 hover:text-red-500 hover:bg-red-50 transition-colors shadow-sm"
                          title="Delete Part"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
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

export default AdminSpareParts;