import { useState, useEffect } from "react";
import { Header } from "./Header";
import { useCartStore } from "../store/cartStore";
import { formatCurrency } from "../utils/format";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { ArrowLeft, ShoppingBag, CheckCircle, Loader2 } from "lucide-react";
import orderService, { OrderRequest } from "../services/order.service";
import { toast } from "sonner";
import { getImageUrl } from "../utils/imageHelper";
import { Footer } from "./Footer";

interface CheckoutPageProps {
    currentUser: {
        id?: string;
        firstName: string;
        lastName: string;
        email: string;
    } | null;
    onBack: () => void;
    onSuccess: (orderId: string) => void;
    onCartClick?: () => void;
    onAboutClick?: () => void;
    onPrivacyClick?: () => void;
    onDeliveryClick?: () => void;
    onDisclaimerClick?: () => void;
}

export function CheckoutPage({ currentUser, onBack, onSuccess, onCartClick, onAboutClick, onPrivacyClick, onDeliveryClick, onDisclaimerClick }: CheckoutPageProps) {
    const { items, getTotalPrice, clearCart } = useCartStore();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        customer_name: currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : "",
        customer_email: currentUser?.email || "",
        customer_phone: "",
        shipping_address: "",
    });

    // Update form data when currentUser changes
    useEffect(() => {
        if (currentUser) {
            setFormData(prev => ({
                ...prev,
                customer_name: `${currentUser.firstName} ${currentUser.lastName}`,
                customer_email: currentUser.email
            }));
        }
    }, [currentUser]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (items.length === 0) {
            toast.error("Your cart is empty");
            return;
        }

        try {
            setLoading(true);

            const orderData: OrderRequest = {
                user_id: currentUser?.id,
                total_amount: getTotalPrice(),
                shipping_address: formData.shipping_address,
                customer_name: formData.customer_name,
                customer_email: formData.customer_email,
                customer_phone: formData.customer_phone,
                items: items.map(item => ({
                    product_id: item.id,
                    quantity: item.quantity,
                    unit_price: item.price
                }))
            };

            const response = await orderService.placeOrder(orderData);

            toast.success("Order placed successfully!");
            clearCart();
            onSuccess(String(response.order_id));
        } catch (error) {
            console.error("Order placement failed:", error);
            toast.error("Failed to place order. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <Header onCartClick={onCartClick} onAboutClick={onAboutClick} />
            <div className="py-12 px-4 sm:px-6 max-w-6xl mx-auto">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-slate-500 hover:text-[#103021] font-bold mb-8 transition-colors group"
                >
                    <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                    Back to Products
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Form Side */}
                    <div className="lg:col-span-7">
                        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-slate-100">
                            <h1 className="text-3xl font-black text-[#103021] mb-8">Checkout Information</h1>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="customer_name">Full Name</Label>
                                        <Input
                                            id="customer_name"
                                            name="customer_name"
                                            value={formData.customer_name}
                                            onChange={handleChange}
                                            required
                                            placeholder="John Doe"
                                            className="rounded-xl h-12"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="customer_email">Email Address</Label>
                                        <Input
                                            id="customer_email"
                                            name="customer_email"
                                            type="email"
                                            value={formData.customer_email}
                                            onChange={handleChange}
                                            required
                                            placeholder="john@example.com"
                                            className="rounded-xl h-12"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="customer_phone">Phone Number (Optional)</Label>
                                        <Input
                                            id="customer_phone"
                                            name="customer_phone"
                                            value={formData.customer_phone}
                                            onChange={handleChange}
                                            placeholder="+91 9876543210"
                                            className="rounded-xl h-12"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="shipping_address">Shipping Address</Label>
                                    <Textarea
                                        id="shipping_address"
                                        name="shipping_address"
                                        value={formData.shipping_address}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter your complete delivery address"
                                        className="rounded-xl min-h-[120px] resize-none"
                                    />
                                </div>

                                <div className="pt-8">
                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full h-14 rounded-2xl bg-[#103021] hover:bg-black text-white font-black text-lg gap-3 shadow-xl shadow-emerald-700/10"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="h-5 w-5 animate-spin" />
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                <CheckCircle className="h-5 w-5" />
                                                Confirm & Place Order
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Summary Side */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 sticky top-28">
                            <h2 className="text-xl font-black text-[#103021] mb-6 flex items-center gap-2">
                                <ShoppingBag className="h-5 w-5" />
                                Order Summary
                            </h2>

                            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 mb-8">
                                {items.map((item: any) => (
                                    <div key={item.id} className="flex gap-4 items-center group">
                                        <div className="h-16 w-16 rounded-xl overflow-hidden bg-slate-50 shrink-0 border border-slate-100 group-hover:border-emerald-200 transition-colors">
                                            <img
                                                src={getImageUrl(item.image, 'thumb')}
                                                alt={item.name}
                                                className="h-full w-full object-cover transition-transform group-hover:scale-110"
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-sm text-slate-800 truncate">{item.name}</h4>
                                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{item.quantity} x {formatCurrency(item.price)}</p>
                                        </div>
                                        <p className="font-black text-slate-900">{formatCurrency(item.price * item.quantity)}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 pt-6 border-t border-slate-100 mb-8">
                                <div className="flex justify-between text-slate-500 font-medium">
                                    <span>Subtotal</span>
                                    <span>{formatCurrency(getTotalPrice())}</span>
                                </div>
                                <div className="flex justify-between text-slate-500 font-medium">
                                    <span>Shipping</span>
                                    <span className="text-emerald-600 font-bold uppercase text-[10px] tracking-widest">Free</span>
                                </div>
                                <div className="flex justify-between text-xl font-black text-[#103021] pt-3">
                                    <span>Total</span>
                                    <span>{formatCurrency(getTotalPrice())}</span>
                                </div>
                            </div>

                            <div className="p-4 bg-slate-50 rounded-2xl flex gap-3">
                                <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
                                <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                                    Your payment is secured and processed via our trusted gateway. Delivery takes 3-5 business days.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer
                onTermsClick={() => window.location.hash = "terms-and-conditions"}
                onAboutClick={onAboutClick}
                onPrivacyClick={onPrivacyClick}
                onDeliveryClick={onDeliveryClick}
                onDisclaimerClick={onDisclaimerClick}
            />
        </div>
    );
}
