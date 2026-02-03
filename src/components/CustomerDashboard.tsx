import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ShoppingCart, Clock, CheckCircle, Package } from "lucide-react";
import orderService, { OrderResponse } from "../services/order.service";
import { toast } from "sonner";
import { formatCurrency } from "../utils/format";

interface CustomerDashboardProps {
    userId: string;
}

export function CustomerDashboard({ userId }: CustomerDashboardProps) {
    const [orders, setOrders] = useState<OrderResponse[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            setIsLoading(true);
            const data = await orderService.getUserOrders(userId);
            setOrders(data);
        } catch (error: any) {
            toast.error("Failed to load dashboard data");
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const stats = {
        total: orders.length,
        pending: orders.filter((o) => o.status === "pending").length,
        shipped: orders.filter((o) => o.status === "shipped").length,
        delivered: orders.filter((o) => o.status === "delivered").length,
        totalSpent: orders.reduce((acc, o) => acc + o.total_amount, 0),
    };

    const recentOrders = orders.slice(0, 5);

    const getStatusColor = (status: string) => {
        switch (status) {
            case "pending":
                return "text-amber-700 bg-amber-100 border-amber-200";
            case "shipped":
                return "text-indigo-700 bg-indigo-100 border-indigo-200";
            case "delivered":
                return "text-emerald-700 bg-emerald-100 border-emerald-200";
            case "cancelled":
                return "text-rose-700 bg-rose-100 border-rose-200";
            default:
                return "text-slate-600 bg-slate-100 border-slate-200";
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "pending":
                return <Clock className="w-4 h-4" />;
            case "shipped":
                return <Package className="w-4 h-4" />;
            case "delivered":
                return <CheckCircle className="w-4 h-4" />;
            default:
                return <ShoppingCart className="w-4 h-4" />;
        }
    };

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div>
                <h2 className="text-4xl font-black text-[#103021]">Welcome Back!</h2>
                <p className="text-slate-500 mt-2 font-medium">
                    Monitor your purchase history and order tracks
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="rounded-3xl border-slate-100 shadow-sm border">
                    <CardHeader className="pb-3">
                        <CardDescription className="font-bold uppercase tracking-widest text-[10px]">Total Orders</CardDescription>
                        <CardTitle className="text-3xl font-black text-[#103021]">{stats.total}</CardTitle>
                    </CardHeader>
                </Card>

                <Card className="rounded-3xl border-slate-100 shadow-sm border">
                    <CardHeader className="pb-3">
                        <CardDescription className="font-bold uppercase tracking-widest text-[10px]">Processing</CardDescription>
                        <CardTitle className="text-3xl font-black text-yellow-600">{stats.pending}</CardTitle>
                    </CardHeader>
                </Card>

                <Card className="rounded-3xl border-slate-100 shadow-sm border">
                    <CardHeader className="pb-3">
                        <CardDescription className="font-bold uppercase tracking-widest text-[10px]">In Transit</CardDescription>
                        <CardTitle className="text-3xl font-black text-purple-600">{stats.shipped}</CardTitle>
                    </CardHeader>
                </Card>

                <Card className="rounded-3xl border-slate-100 shadow-sm border">
                    <CardHeader className="pb-3">
                        <CardDescription className="font-bold uppercase tracking-widest text-[10px]">Total Value</CardDescription>
                        <CardTitle className="text-3xl font-black text-emerald-600">{formatCurrency(stats.totalSpent)}</CardTitle>
                    </CardHeader>
                </Card>
            </div>

            {/* Recent Orders */}
            <Card className="rounded-[2.5rem] border-slate-100 shadow-sm border overflow-hidden">
                <CardHeader className="p-8 border-b border-slate-50 bg-slate-50/30">
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-xl font-black text-[#103021]">Recent Purchases</CardTitle>
                            <CardDescription className="font-medium mt-1">Your latest transaction history</CardDescription>
                        </div>
                        <ShoppingCart className="w-8 h-8 text-slate-200" />
                    </div>
                </CardHeader>
                <CardContent className="p-8">
                    {isLoading ? (
                        <div className="text-center py-12 text-slate-400 font-bold uppercase tracking-widest text-xs animate-pulse">Loading items...</div>
                    ) : recentOrders.length === 0 ? (
                        <div className="text-center py-12">
                            <Package className="w-16 h-16 mx-auto mb-6 text-slate-100" />
                            <p className="text-slate-500 font-medium">No purchase history yet</p>
                            <p className="text-xs text-slate-400 mt-2 uppercase tracking-widest font-black">All set to start shopping!</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {recentOrders.map((order) => (
                                <div
                                    key={order.id}
                                    className="flex items-center justify-between p-8 border border-slate-100 rounded-[2rem] hover:bg-slate-50/80 transition-all hover:shadow-md group"
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-4 mb-2">
                                            <span className="font-black text-[#103021]">
                                                Order #{order.id}
                                            </span>
                                            <span
                                                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusColor(
                                                    order.status
                                                )}`}
                                            >
                                                {getStatusIcon(order.status)}
                                                {order.status}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
                                            {new Date(order.created_at).toLocaleDateString("en-US", {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            })}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Total</p>
                                        <p className="text-xl font-black text-[#103021]">
                                            {formatCurrency(order.total_amount)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
