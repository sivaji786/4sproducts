import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Package, Search } from "lucide-react";
import orderService, { OrderResponse } from "../services/order.service";
import { toast } from "sonner";
import { formatCurrency } from "../utils/format";

export function AdminOrders() {
    const [view, setView] = useState<'list' | 'details'>('list');
    const [orders, setOrders] = useState<OrderResponse[]>([]);
    const [filteredOrders, setFilteredOrders] = useState<OrderResponse[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState<string>("all");
    const [selectedOrder, setSelectedOrder] = useState<OrderResponse | null>(null);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        loadOrders();
    }, []);

    useEffect(() => {
        filterOrders();
    }, [statusFilter, orders, searchTerm]);

    const loadOrders = async () => {
        try {
            setIsLoading(true);
            const data = await orderService.getAllOrders();
            setOrders(data);
        } catch (error: any) {
            toast.error("Failed to load orders");
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const filterOrders = () => {
        let result = orders;
        if (statusFilter !== "all") {
            result = result.filter((o: OrderResponse) => o.status === statusFilter);
        }
        if (searchTerm) {
            result = result.filter((o: OrderResponse) =>
                o.id.toString().includes(searchTerm) ||
                o.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                o.customer_email.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        setFilteredOrders(result);
    };

    const handleUpdateStatus = async (orderId: string, newStatus: string) => {
        try {
            await orderService.updateOrderStatus(orderId, newStatus);
            toast.success(`Order status updated to ${newStatus}`);
            loadOrders();
            if (selectedOrder && selectedOrder.id === orderId) {
                setSelectedOrder({ ...selectedOrder, status: newStatus as any });
            }
        } catch (error) {
            toast.error("Failed to update status");
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-200";
            case "confirmed": return "bg-blue-100 text-blue-800 border-blue-200";
            case "shipped": return "bg-purple-100 text-purple-800 border-purple-200";
            case "delivered": return "bg-green-100 text-green-800 border-green-200";
            case "cancelled": return "bg-red-100 text-red-800 border-red-200";
            default: return "bg-gray-100 text-gray-800 border-gray-200";
        }
    };

    const statusOptions = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

    if (view === 'details' && selectedOrder) {
        return (
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <Button variant="outline" onClick={() => setView('list')} className="rounded-xl font-bold">
                        Back to Orders
                    </Button>
                    <div className="flex gap-2">
                        {statusOptions.map(status => (
                            <Button
                                key={status}
                                onClick={() => handleUpdateStatus(selectedOrder.id, status)}
                                disabled={selectedOrder.status === status}
                                variant={selectedOrder.status === status ? "default" : "outline"}
                                size="sm"
                                className="rounded-lg text-[10px] font-black uppercase tracking-widest"
                            >
                                {status}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
                    <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                        <div>
                            <h2 className="text-2xl font-black text-[#103021]">Order Details</h2>
                            <p className="text-slate-500 font-medium">Order ID: #{selectedOrder.id} • Placed {new Date(selectedOrder.created_at).toLocaleString()}</p>
                        </div>
                        <Badge className={`${getStatusColor(selectedOrder.status)} px-4 py-2 font-black uppercase text-xs rounded-xl tracking-widest`}>
                            {selectedOrder.status}
                        </Badge>
                    </div>

                    <div className="p-8 grid md:grid-cols-2 gap-12">
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Customer Info</h3>
                                <div className="space-y-1 font-bold">
                                    <p className="text-lg text-[#103021]">{selectedOrder.customer_name}</p>
                                    <p className="text-slate-600">{selectedOrder.customer_email}</p>
                                    <p className="text-slate-600">{selectedOrder.customer_phone}</p>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Shipping Address</h3>
                                <p className="bg-slate-50 p-6 rounded-2xl text-slate-700 font-medium border border-slate-100">{selectedOrder.shipping_address}</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">Order Summary</h3>
                            <div className="border border-slate-100 rounded-2xl overflow-hidden">
                                <table className="w-full text-sm">
                                    <thead className="bg-slate-50 border-b border-slate-100">
                                        <tr>
                                            <th className="px-6 py-4 text-left font-black text-[#103021]">Item</th>
                                            <th className="px-6 py-4 text-center font-black text-[#103021]">Qty</th>
                                            <th className="px-6 py-4 text-right font-black text-[#103021]">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {selectedOrder.items?.map((item: any, idx: number) => (
                                            <tr key={idx}>
                                                <td className="px-6 py-4 font-bold text-slate-700">{item.product_name}</td>
                                                <td className="px-6 py-4 text-center font-bold text-slate-600">{item.quantity}</td>
                                                <td className="px-6 py-4 text-right font-black text-[#103021]">{formatCurrency(item.unit_price * item.quantity)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot className="bg-slate-50/50">
                                        <tr>
                                            <td colSpan={2} className="px-6 py-6 text-right font-bold text-slate-500">Order Total</td>
                                            <td className="px-6 py-6 text-right font-black text-2xl text-emerald-700">{formatCurrency(selectedOrder.total_amount)}</td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4 py-2 px-4 bg-white border border-slate-100 rounded-2xl shadow-sm flex-1 max-w-md">
                    <Search className="w-5 h-5 text-slate-300" />
                    <input
                        className="bg-transparent border-none outline-none text-sm font-bold text-slate-700 w-full"
                        placeholder="Search orders by ID, name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-white border-2 border-slate-100 p-3 rounded-2xl text-xs font-black uppercase tracking-widest outline-none hover:border-slate-300 transition-colors"
                    >
                        <option value="all">All Statuses</option>
                        {statusOptions.map(s => <option key={s} value={s}>{s.toUpperCase()}</option>)}
                    </select>
                </div>
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 text-slate-300">
                    <div className="w-10 h-10 border-4 border-slate-100 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
                </div>
            ) : filteredOrders.length === 0 ? (
                <div className="bg-slate-50 border-dashed border-2 border-slate-200 rounded-[2.5rem] py-24 text-center">
                    <Package className="w-16 h-16 text-slate-200 mx-auto mb-6" />
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No orders match your criteria</p>
                </div>
            ) : (
                <div className="bg-white rounded-3xl border border-slate-100 overflow-x-auto shadow-sm">
                    <table className="w-full text-sm min-w-[800px]">
                        <thead className="bg-slate-50 border-b border-slate-100">
                            <tr>
                                <th className="px-8 py-5 text-left font-black text-[#103021] uppercase tracking-[0.15em] text-[10px]">Order Info</th>
                                <th className="px-8 py-5 text-left font-black text-[#103021] uppercase tracking-[0.15em] text-[10px]">Customer</th>
                                <th className="px-8 py-5 text-left font-black text-[#103021] uppercase tracking-[0.15em] text-[10px]">Amount</th>
                                <th className="px-8 py-5 text-center font-black text-[#103021] uppercase tracking-[0.15em] text-[10px]">Status</th>
                                <th className="px-8 py-5 text-right font-black text-[#103021] uppercase tracking-[0.15em] text-[10px]">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredOrders.map((order: OrderResponse) => (
                                <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <p className="font-black text-[#103021]">#{order.id}</p>
                                        <p className="text-[10px] text-slate-400 font-bold">{new Date(order.created_at).toLocaleDateString()}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="font-bold text-[#103021]">{order.customer_name}</p>
                                        <p className="text-xs text-slate-400">{order.customer_email}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="font-black text-emerald-700">{formatCurrency(order.total_amount)}</p>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <Badge className={`${getStatusColor(order.status)} font-black text-[9px] uppercase tracking-widest px-3 py-1 rounded-lg border`}>
                                            {order.status}
                                        </Badge>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => {
                                                setSelectedOrder(order);
                                                setView('details');
                                            }}
                                            className="font-black text-xs text-[#103021] hover:bg-slate-100 rounded-xl"
                                        >
                                            View
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
