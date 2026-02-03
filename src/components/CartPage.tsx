import { useCartStore } from "../store/cartStore";
import { formatCurrency } from "../utils/format";
import { Minus, Plus, ShoppingCart, X, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { getImageUrl } from "../utils/imageHelper";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface CartPageProps {
    onBack: () => void;
    onCheckout: () => void;
    onLoginClick?: () => void;
    onUserLoginClick?: () => void;
    currentUser?: {
        id: string;
        email: string;
        firstName: string;
        lastName: string;
    } | null;
    onUserLogout?: () => void;
    onTermsClick?: () => void;
    onAboutClick?: () => void;
    onPrivacyClick?: () => void;
    onDeliveryClick?: () => void;
    onDisclaimerClick?: () => void;
}

export function CartPage({
    onBack,
    onCheckout,
    onLoginClick,
    onUserLoginClick,
    currentUser,
    onUserLogout,
    onTermsClick,
    onAboutClick,
    onPrivacyClick,
    onDeliveryClick,
    onDisclaimerClick
}: CartPageProps) {
    const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCartStore();

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Header
                onLoginClick={onLoginClick}
                onUserLoginClick={onUserLoginClick}
                currentUser={currentUser}
                onUserLogout={onUserLogout}
                onCartClick={() => { }} // Already on cart page
                onAboutClick={onAboutClick}
            />

            <main className="flex-1 py-12 px-4 sm:px-6">
                <div className="w-full lg:w-[85%] mx-auto">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-slate-500 hover:text-[#103021] font-bold mb-8 transition-colors group"
                    >
                        <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                        Continue Shopping
                    </button>

                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Cart Items List */}
                        <div className="flex-1">
                            <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
                                <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-emerald-100 rounded-2xl text-emerald-700">
                                            <ShoppingCart className="h-6 w-6" />
                                        </div>
                                        <h1 className="text-2xl font-black text-[#103021]">Your Shopping Cart</h1>
                                    </div>
                                    <span className="bg-slate-100 text-slate-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                                        {getTotalItems()} Items
                                    </span>
                                </div>

                                {items.length === 0 ? (
                                    <div className="p-20 flex flex-col items-center justify-center text-center">
                                        <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-8 shadow-inner">
                                            <ShoppingCart className="h-10 w-10 text-slate-200" />
                                        </div>
                                        <h3 className="text-xl font-black text-[#103021] mb-2">Cart is empty</h3>
                                        <p className="text-slate-400 text-sm mb-10 font-medium">Looks like you haven't added anything to your cart yet.</p>
                                        <Button
                                            onClick={onBack}
                                            variant="outline"
                                            className="rounded-2xl border-2 border-slate-100 hover:border-[#103021] hover:bg-slate-50 font-black text-xs uppercase tracking-widest px-8 transition-all"
                                        >
                                            Browse Catalogue
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-slate-100">
                                        {items.map((item: any) => (
                                            <div key={item.id} className="p-4 sm:p-8 flex flex-col sm:flex-row gap-4 sm:gap-6 hover:bg-slate-50/50 transition-all group">
                                                <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-2xl sm:rounded-3xl overflow-hidden bg-white shrink-0 border border-slate-100 group-hover:border-emerald-200 transition-colors p-4 flex items-center justify-center mx-auto sm:mx-0">
                                                    <img
                                                        src={getImageUrl(item.image, 'thumb')}
                                                        alt={item.name}
                                                        className="w-full h-full object-contain transition-transform group-hover:scale-110"
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0 flex flex-col justify-center">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <div>
                                                            <h4 className="font-black text-[#103021] text-base sm:text-lg mb-1 group-hover:text-emerald-700 transition-colors uppercase tracking-tight line-clamp-2">{item.name}</h4>
                                                            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black leading-none">{item.category}</p>
                                                        </div>
                                                        <button
                                                            onClick={() => removeItem(item.id)}
                                                            className="text-slate-300 hover:text-red-500 transition-colors p-2 rounded-xl hover:bg-red-50 shrink-0"
                                                            title="Remove Item"
                                                        >
                                                            <X className="h-5 w-5" />
                                                        </button>
                                                    </div>

                                                    <div className="flex flex-wrap items-center justify-between mt-4 sm:mt-6 gap-4">
                                                        <p className="font-black text-[#103021] text-xl sm:text-2xl">{formatCurrency(item.price)}</p>

                                                        <div className="flex items-center border-2 border-slate-100 rounded-2xl bg-white overflow-hidden shadow-sm scale-90 sm:scale-100 origin-left">
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                className="p-2 sm:p-3 px-4 sm:px-5 hover:bg-slate-50 text-slate-500 transition-colors"
                                                            >
                                                                <Minus className="h-4 w-4" />
                                                            </button>
                                                            <span className="w-8 sm:w-12 text-center text-xs sm:text-sm font-black text-[#103021]">
                                                                {item.quantity}
                                                            </span>
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                className="p-2 sm:p-3 px-4 sm:px-5 hover:bg-slate-50 text-slate-500 transition-colors"
                                                            >
                                                                <Plus className="h-4 w-4" />
                                                            </button>
                                                        </div>

                                                        <div className="text-right sm:ml-auto">
                                                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Total</p>
                                                            <p className="font-black text-emerald-700 text-lg sm:text-xl">{formatCurrency(item.price * item.quantity)}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Order Summary Side */}
                        {items.length > 0 && (
                            <div className="w-full lg:w-[400px]">
                                <div className="bg-[#103021] rounded-[2rem] p-8 shadow-xl shadow-emerald-950/20 sticky top-28 text-white">
                                    <h2 className="text-xl font-black uppercase tracking-widest mb-8 border-b border-white/10 pb-6">Order Summary</h2>

                                    <div className="space-y-4 mb-10">
                                        <div className="flex justify-between items-center">
                                            <span className="text-white/60 font-medium">Subtotal</span>
                                            <span className="font-bold">{formatCurrency(getTotalPrice())}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-white/60 font-medium">Shipping</span>
                                            <span className="text-[#ffd600] font-black uppercase text-[10px] tracking-widest">Free</span>
                                        </div>
                                        <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                                            <span className="text-xl font-black uppercase tracking-widest">Total</span>
                                            <span className="text-3xl font-black text-[#ffd600]">{formatCurrency(getTotalPrice())}</span>
                                        </div>
                                    </div>

                                    <Button
                                        onClick={onCheckout}
                                        className="w-full h-16 rounded-2xl bg-[#ffd600] hover:bg-white text-[#103021] font-black text-xs uppercase tracking-[0.2em] gap-3 transition-all hover:scale-[1.02] active:scale-[0.98] border-none shadow-lg shadow-yellow-500/10"
                                    >
                                        Proceed to Checkout
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>

                                    <div className="mt-8 flex flex-col gap-4">
                                        <div className="flex items-center gap-3 text-white/40">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                            <p className="text-[10px] font-bold uppercase tracking-wider">Free delivery PAN India</p>
                                        </div>
                                        <div className="flex items-center gap-3 text-white/40">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                            <p className="text-[10px] font-bold uppercase tracking-wider">Secure SSL checkout</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer onTermsClick={onTermsClick} onAboutClick={onAboutClick} onPrivacyClick={onPrivacyClick} onDeliveryClick={onDeliveryClick} onDisclaimerClick={onDisclaimerClick} />
        </div>
    );
}
