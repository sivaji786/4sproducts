import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "./ui/sheet";
import { useCartStore } from "../store/cartStore";
import { formatCurrency } from "../utils/format";
import { Minus, Plus, ShoppingCart, X, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { getImageUrl } from "../utils/imageHelper";

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    onCheckout: () => void;
}

export function CartDrawer({ isOpen, onClose, onCheckout }: CartDrawerProps) {
    const { items, updateQuantity, removeItem, getTotalPrice, getTotalItems } = useCartStore();

    return (
        <Sheet open={isOpen} onOpenChange={onClose}>
            <SheetContent className="flex flex-col w-full sm:max-w-md p-0 gap-0">
                <SheetHeader className="p-6 border-b">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
                            <ShoppingCart className="h-5 w-5" />
                        </div>
                        <SheetTitle className="text-xl font-bold">Shopping Cart</SheetTitle>
                        <span className="ml-auto bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full text-xs font-bold">
                            {getTotalItems()} Items
                        </span>
                    </div>
                </SheetHeader>

                <ScrollArea className="flex-1">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
                            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-8 shadow-inner">
                                <ShoppingCart className="h-10 w-10 text-slate-200" />
                            </div>
                            <h3 className="text-xl font-black text-[#103021] mb-2">Cart is empty</h3>
                            <p className="text-slate-400 text-sm mb-10 font-medium">Looks like you haven't added anything to your cart yet.</p>
                            <Button
                                onClick={onClose}
                                variant="outline"
                                className="rounded-2xl border-2 border-slate-100 hover:border-[#103021] hover:bg-slate-50 font-black text-xs uppercase tracking-widest px-8 transition-all"
                            >
                                Browse Catalogue
                            </Button>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {items.map((item: any) => (
                                <div key={item.id} className="p-6 flex gap-4 hover:bg-slate-50/50 transition-all group">
                                    <div className="h-24 w-24 rounded-2xl overflow-hidden bg-white shrink-0 border border-slate-100 group-hover:border-emerald-200 transition-colors p-2 flex items-center justify-center">
                                        <img
                                            src={getImageUrl(item.image, 'thumb')}
                                            alt={item.name}
                                            className="w-full h-full object-contain transition-transform group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="font-black text-[#103021] truncate pr-2 group-hover:text-emerald-700 transition-colors uppercase text-sm tracking-tight">{item.name}</h4>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-slate-300 hover:text-red-500 transition-colors p-1"
                                                title="Remove Item"
                                            >
                                                <X className="h-4 w-4" />
                                            </button>
                                        </div>
                                        <p className="text-[10px] text-slate-400 mb-4 uppercase tracking-widest font-black leading-none">{item.category}</p>
                                        <div className="flex items-center justify-between mt-auto">
                                            <p className="font-black text-[#103021] text-lg">{formatCurrency(item.price)}</p>

                                            <div className="flex items-center border-2 border-slate-100 rounded-xl bg-white overflow-hidden shadow-sm">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="p-1.5 px-3 hover:bg-slate-50 text-slate-500 transition-colors"
                                                >
                                                    <Minus className="h-3 w-3" />
                                                </button>
                                                <span className="w-10 text-center text-xs font-black text-[#103021]">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="p-1.5 px-3 hover:bg-slate-50 text-slate-500 transition-colors"
                                                >
                                                    <Plus className="h-3 w-3" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </ScrollArea>

                {items.length > 0 && (
                    <SheetFooter className="p-8 border-t bg-slate-50/50 flex-col gap-4">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Subtotal</span>
                            <span className="text-3xl font-black text-[#103021]">{formatCurrency(getTotalPrice())}</span>
                        </div>
                        <Button
                            onClick={onCheckout}
                            className="w-full h-16 rounded-2xl bg-[#103021] hover:bg-black text-white font-black text-xs uppercase tracking-[0.2em] gap-3 shadow-xl shadow-emerald-700/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
                        >
                            Proceed to Checkout
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                        <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                            Free shipping on all e-catalogue orders
                        </p>
                    </SheetFooter>
                )}
            </SheetContent>
        </Sheet>
    );
}
