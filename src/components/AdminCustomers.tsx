import { useState, useEffect } from "react";
import customerService, { Customer } from "../services/customer.service";
import {
    Users,
    Mail,
    Phone,
    MapPin,
    Trash2,
    ShieldCheck,
    ShieldAlert,
    Loader2,
    Search
} from "lucide-react";
import { toast } from "sonner";

export function AdminCustomers() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [isDeleting, setIsDeleting] = useState<number | null>(null);

    const fetchCustomers = async () => {
        try {
            setLoading(true);
            const data = await customerService.getCustomers();
            setCustomers(data);
        } catch (error) {
            console.error("Failed to fetch customers:", error);
            toast.error("Failed to load customers");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this customer? This action cannot be undone.")) return;

        try {
            setIsDeleting(id);
            await customerService.deleteCustomer(id);
            toast.success("Customer deleted successfully");
            fetchCustomers();
        } catch (error) {
            console.error("Failed to delete customer:", error);
            toast.error("Failed to delete customer");
        } finally {
            setIsDeleting(null);
        }
    };

    const filteredCustomers = customers.filter(c =>
        `${c.first_name} ${c.last_name}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.phone?.includes(searchQuery)
    );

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
                        placeholder="Search customers by name, email or phone..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103021] focus:border-transparent"
                    />
                </div>
                <p className="text-gray-600">Total Customers: {filteredCustomers.length}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCustomers.map((customer) => (
                    <div key={customer.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-[#103021] font-bold text-lg">
                                        {customer.first_name[0]}{customer.last_name[0]}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900">{customer.first_name} {customer.last_name}</h3>
                                        <p className="text-xs text-gray-500 uppercase tracking-wider">{customer.customer_type || 'Retail Customer'}</p>
                                    </div>
                                </div>
                                <div className={customer.is_active ? "text-green-600" : "text-red-600"}>
                                    {customer.is_active ? <ShieldCheck className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Mail className="w-4 h-4" />
                                    <span className="truncate">{customer.email}</span>
                                </div>
                                {customer.phone && (
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Phone className="w-4 h-4" />
                                        <span>{customer.phone}</span>
                                    </div>
                                )}
                                {(customer.city || customer.state) && (
                                    <div className="flex items-start gap-2 text-sm text-gray-600">
                                        <MapPin className="w-4 h-4 mt-0.5" />
                                        <span>{customer.city}, {customer.state} {customer.pincode}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
                            <span className="text-xs text-gray-500">Member since {new Date().getFullYear()}</span>
                            <button
                                onClick={() => handleDelete(customer.id)}
                                disabled={isDeleting === customer.id}
                                className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition-colors"
                                title="Delete Customer"
                            >
                                {isDeleting === customer.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                ))}

                {filteredCustomers.length === 0 && (
                    <div className="col-span-full bg-white rounded-xl border border-dashed border-gray-300 p-12 text-center">
                        <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-gray-900 font-medium">No customers found</h3>
                        <p className="text-gray-500">No customers match your search criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
