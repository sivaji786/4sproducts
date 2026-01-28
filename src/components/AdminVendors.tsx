import { useState, useEffect } from "react";
import vendorService, { Vendor } from "../services/vendor.service";
import {
    Truck,
    Mail,
    Phone,
    MapPin,
    Trash2,
    Star,
    Plus,
    Loader2,
    Search,
    Edit,
    Building2
} from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

export function AdminVendors() {
    const [vendors, setVendors] = useState<Vendor[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [isDeleting, setIsDeleting] = useState<number | null>(null);

    const fetchVendors = async () => {
        try {
            setLoading(true);
            const data = await vendorService.getVendors();
            setVendors(data);
        } catch (error) {
            console.error("Failed to fetch vendors:", error);
            toast.error("Failed to load vendors");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVendors();
    }, []);

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this vendor?")) return;

        try {
            setIsDeleting(id);
            await vendorService.deleteVendor(id);
            toast.success("Vendor deleted successfully");
            fetchVendors();
        } catch (error) {
            console.error("Failed to delete vendor:", error);
            toast.error("Failed to delete vendor");
        } finally {
            setIsDeleting(null);
        }
    };

    const filteredVendors = vendors.filter(v =>
        v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.contact_person.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800';
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            case 'inactive': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center p-12">
                <Loader2 className="w-8 h-8 animate-spin text-[#103021]" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search vendors by name, category..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103021] focus:border-transparent"
                    />
                </div>
                <Button className="bg-[#103021] hover:bg-[#1a4a32] text-white w-full md:w-auto">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Vendor
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {filteredVendors.map((vendor) => (
                    <div key={vendor.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-lg bg-[#103021]/5 flex items-center justify-center text-[#103021]">
                                        <Building2 className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-900">{vendor.name}</h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(vendor.status)}`}>
                                                {vendor.status}
                                            </span>
                                            <span className="text-gray-400">•</span>
                                            <span className="text-xs text-gray-500 font-medium">{vendor.category}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2 py-1 rounded text-sm font-bold">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    {vendor.rating}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                                            <Mail className="w-4 h-4" />
                                        </div>
                                        <span className="truncate">{vendor.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                                            <Phone className="w-4 h-4" />
                                        </div>
                                        <span>{vendor.phone}</span>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-start gap-2 text-sm text-gray-600">
                                        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 shrink-0">
                                            <MapPin className="w-4 h-4" />
                                        </div>
                                        <span className="line-clamp-2">{vendor.city}, {vendor.state}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                                            <Truck className="w-4 h-4" />
                                        </div>
                                        <span>{vendor.total_orders} Orders</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
                            <div className="text-sm font-medium text-gray-600">
                                Contact: <span className="text-gray-900">{vendor.contact_person}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => { }}
                                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                    title="Edit Vendor"
                                >
                                    <Edit className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => handleDelete(vendor.id)}
                                    disabled={isDeleting === vendor.id}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Delete Vendor"
                                >
                                    {isDeleting === vendor.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {filteredVendors.length === 0 && (
                    <div className="col-span-full bg-white rounded-xl border border-dashed border-gray-300 p-12 text-center">
                        <Truck className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-gray-900 font-medium">No vendors found</h3>
                        <p className="text-gray-500">No vendors match your search criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
