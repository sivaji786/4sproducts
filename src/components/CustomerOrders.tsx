import { useState, useEffect } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Package, Clock, ArrowLeft, ExternalLink } from "lucide-react";
import orderService, { OrderResponse } from "../services/order.service";
import { toast } from "sonner";
import { formatCurrency } from "../utils/format";

interface CustomerOrdersProps {
    userId: string;
}

export function CustomerOrders({ userId }: CustomerOrdersProps) {
    const [view, setView] = useState<'list' | 'details'>('list');
    const [orders, setOrders] = useState<OrderResponse[]>([]);
    const [filteredOrders, setFilteredOrders] = useState<OrderResponse[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState<string>("all");
    const [selectedOrder, setSelectedOrder] = useState<OrderResponse | null>(null);

    useEffect(() => {
        loadOrders();
    }, []);

    useEffect(() => {
        filterOrders();
    }, [statusFilter, orders]);

    const loadOrders = async () => {
        try {
            setIsLoading(true);
            const data = await orderService.getUserOrders(userId);
            setOrders(data);
        } catch (error: any) {
            toast.error("Failed to load orders");
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const filterOrders = () => {
        if (statusFilter === "all") {
            setFilteredOrders(orders);
        } else {
            setFilteredOrders(orders.filter((o) => o.status === statusFilter));
        }
    };

    const handleViewDetails = (order: OrderResponse) => {
        setSelectedOrder(order);
        setView('details');
    };

    const handleBackToList = () => {
        setView('list');
        setSelectedOrder(null);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "pending":
                return "bg-yellow-100 text-yellow-800 border-yellow-200";
            case "confirmed":
                return "bg-blue-100 text-blue-800 border-blue-200";
            case "shipped":
                return "bg-purple-100 text-purple-800 border-purple-200";
            case "delivered":
                return "bg-green-100 text-green-800 border-green-200";
            case "cancelled":
                return "bg-red-100 text-red-800 border-red-200";
            default:
                return "bg-gray-100 text-gray-800 border-gray-200";
        }
    };

    const statusFilters = [
        { value: "all", label: "All" },
        { value: "pending", label: "Pending" },
        { value: "confirmed", label: "Confirmed" },
        { value: "shipped", label: "Shipped" },
        { value: "delivered", label: "Delivered" },
        { value: "cancelled", label: "Cancelled" },
    ];

    if (view === 'details' && selectedOrder) {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" onClick={handleBackToList} className="pl-0 gap-2 hover:bg-transparent hover:text-[#103021] font-bold">
                        <ArrowLeft className="w-5 h-5" />
                        <span className="text-lg">Back to My Orders</span>
                    </Button>
                </div>

                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-8 border-b border-slate-50 flex justify-between items-start bg-slate-50/50">
                        <div>
                            <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Order Details</p>
                            <h2 className="text-2xl font-black text-[#103021]">Order #{selectedOrder.id}</h2>
                            <p className="text-sm text-slate-500 mt-2 font-medium">
                                Placed on {new Date(selectedOrder.created_at).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                })}
                            </p>
                        </div>
                        <Badge className={`${getStatusColor(selectedOrder.status)} text-xs font-black px-4 py-2 rounded-xl uppercase tracking-widest`}>
                            {selectedOrder.status}
                        </Badge>
                    </div>

                    <div className="p-8 space-y-10">
                        {/* Shipping Info */}
                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Contact Information</h3>
                                <div className="space-y-1">
                                    <p className="font-bold text-[#103021]">{selectedOrder.customer_name}</p>
                                    <p className="text-slate-600">{selectedOrder.customer_email}</p>
                                    <p className="text-slate-600">{selectedOrder.customer_phone}</p>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Shipping Address</h3>
                                <p className="text-slate-700 font-medium leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                    {selectedOrder.shipping_address}
                                </p>
                            </div>
                        </div>

                        {/* Items */}
                        <div>
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 font-bold">
                                Order Items
                            </h3>
                            <div className="border border-slate-100 rounded-2xl overflow-x-auto shadow-sm">
                                <table className="w-full text-sm min-w-[600px]">
                                    <thead className="bg-slate-50/50 border-b border-slate-100">
                                        <tr>
                                            <th className="px-6 py-4 text-left font-black text-[#103021] uppercase tracking-wider text-[10px]">Product</th>
                                            <th className="px-6 py-4 text-center font-black text-[#103021] uppercase tracking-wider text-[10px]">Quantity</th>
                                            <th className="px-6 py-4 text-right font-black text-[#103021] uppercase tracking-wider text-[10px]">Price</th>
                                            <th className="px-6 py-4 text-right font-black text-[#103021] uppercase tracking-wider text-[10px]">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50 text-slate-600">
                                        {selectedOrder.items?.map((item, index) => (
                                            <tr key={index} className="hover:bg-slate-50/30 transition-colors">
                                                <td className="px-6 py-4">
                                                    <p className="font-bold text-[#103021]">{item.product_name}</p>
                                                </td>
                                                <td className="px-6 py-4 text-center font-bold">{item.quantity}</td>
                                                <td className="px-6 py-4 text-right font-medium">{formatCurrency(item.unit_price)}</td>
                                                <td className="px-6 py-4 text-right font-black text-[#103021]">{formatCurrency(item.unit_price * item.quantity)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot className="bg-slate-50/30 border-t border-slate-100">
                                        <tr>
                                            <td colSpan={3} className="px-6 py-6 text-right font-bold text-slate-500">Order Subtotal</td>
                                            <td className="px-6 py-6 text-right font-black text-2xl text-[#103021]">{formatCurrency(selectedOrder.total_amount)}</td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </div>

                        <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl flex gap-4 items-start">
                            <Clock className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
                            <div>
                                <h4 className="font-black text-blue-900 text-sm uppercase tracking-widest mb-1">What's Next?</h4>
                                <p className="text-blue-800 text-sm leading-relaxed font-medium">
                                    Your order is currently {selectedOrder.status}. We'll notify you as soon as it's shipped.
                                    Delivery typically takes 3-5 business days.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-4xl font-black text-[#103021]">My Orders</h2>
                <p className="text-slate-500 mt-2 font-medium">
                    Order history and real-time transit tracking
                </p>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {statusFilters.map((filter) => (
                    <button
                        key={filter.value}
                        onClick={() => setStatusFilter(filter.value)}
                        className={`
                            px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-[0.15em] transition-all border-2
                            ${statusFilter === filter.value
                                ? "bg-[#103021] text-white border-[#103021] shadow-lg shadow-emerald-700/10"
                                : "bg-white text-slate-400 border-slate-100 hover:border-slate-300"
                            }
                        `}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-24 text-slate-400">
                    <div className="w-12 h-12 border-4 border-slate-100 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
                    <p className="font-bold uppercase tracking-widest text-xs">Loading orders...</p>
                </div>
            ) : filteredOrders.length === 0 ? (
                <Card className="rounded-[2.5rem] border-dashed border-2 bg-slate-50/50">
                    <CardContent className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl shadow-slate-200/50 mb-8">
                            <Package className="w-10 h-10 text-slate-200" />
                        </div>
                        <h3 className="text-xl font-black text-[#103021] mb-2">No orders found</h3>
                        <p className="text-slate-500 text-sm max-w-xs mx-auto leading-relaxed">
                            {statusFilter === "all"
                                ? "You haven't placed any orders yet. Start shopping to fill your history!"
                                : `You don't have any orders with status "${statusFilter}".`}
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-6">
                    {filteredOrders.map((order) => (
                        <Card key={order.id} className="rounded-3xl border border-slate-100 hover:shadow-2xl hover:border-emerald-700/20 transition-all duration-500 group overflow-hidden">
                            <CardContent className="p-0">
                                <div className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center gap-4 mb-4">
                                            <h3 className="text-lg font-black text-[#103021]">
                                                Order #{order.id}
                                            </h3>
                                            <Badge className={`${getStatusColor(order.status)} font-black text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-lg border`}>
                                                {order.status}
                                            </Badge>
                                        </div>
                                        <div className="flex gap-6 text-sm">
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-300 mb-1">Placed On</p>
                                                <p className="text-slate-600 font-bold">
                                                    {new Date(order.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-300 mb-1">Total Amount</p>
                                                <p className="text-[#103021] font-black underline decoration-emerald-600 underline-offset-4 decoration-2">
                                                    {formatCurrency(order.total_amount)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <Button
                                            onClick={() => handleViewDetails(order)}
                                            className="bg-[#103021] hover:bg-black text-white font-black uppercase tracking-widest text-[10px] h-12 px-8 rounded-xl shadow-xl shadow-emerald-700/10"
                                        >
                                            View Order Details
                                            <ExternalLink className="w-4 h-4 ml-2" />
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
