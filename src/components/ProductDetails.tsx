import { Button } from "./ui/button";
import { ArrowLeft, Minus, Plus, ShoppingCart, X } from "lucide-react";
import { Product } from "../types/product";
import { getImageUrl } from "../utils/imageHelper";
import { useCartStore } from "../store/cartStore";
import { toast } from "sonner";
import { formatCurrency } from "../utils/format";

interface ProductDetailsProps {
    product: Product;
    onBack: () => void;
}

export function ProductDetails({
    product,
    onBack
}: ProductDetailsProps) {
    const { items: cartItems, addItem, updateQuantity, removeItem } = useCartStore();

    const cartItem = cartItems.find(item => item.id === product.id);

    return (
        <div className="space-y-6 pb-20">
            {/* Header / Back Button */}
            <div className="flex items-center justify-between">
                <Button variant="ghost" className="gap-2 pl-0 hover:bg-transparent hover:text-[#103021] font-bold" onClick={onBack}>
                    <ArrowLeft className="w-5 h-5" />
                    <span className="text-lg">Back to Products</span>
                </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-16 bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-6 lg:p-12">
                {/* Image Section */}
                <div className="bg-slate-50/50 rounded-3xl overflow-hidden border border-slate-100 p-8 flex items-center justify-center min-h-[400px] lg:min-h-[500px]">
                    {product.image ? (
                        <div className="relative w-full h-full flex items-center justify-center">
                            <img
                                src={getImageUrl(product.image, 'large')}
                                alt={product.name}
                                className="w-full h-full object-contain transition-transform hover:scale-105 duration-700"
                            />
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-4 text-slate-300">
                            <X className="w-12 h-12" />
                            <p className="font-black uppercase tracking-[0.2em] text-[10px]">No Item Preview</p>
                        </div>
                    )}
                </div>

                {/* Details Section */}
                <div className="flex flex-col justify-center py-4">
                    <div className="space-y-8">
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <span className="bg-[#103021] text-white text-[10px] px-4 py-2 rounded-xl font-black uppercase tracking-widest shadow-md shadow-emerald-900/10">
                                    {product.category}
                                </span>
                                <span className="bg-emerald-50 text-emerald-700 text-[10px] px-4 py-2 rounded-xl font-black uppercase tracking-widest border border-emerald-100">
                                    In Stock
                                </span>
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-black text-[#103021] mb-4 leading-tight">{product.name}</h1>
                            <p className="text-3xl font-black text-emerald-700">{formatCurrency(product.price)}</p>
                        </div>

                        {/* Nutrition Quick Facts - Relocated here from image overlap */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center group hover:border-emerald-200 transition-colors">
                                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-1 group-hover:text-emerald-600 transition-colors">Protein</p>
                                <p className="text-lg font-black text-[#103021]">{product.nutritionalInfo.protein}g</p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center group hover:border-emerald-200 transition-colors">
                                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-1 group-hover:text-emerald-600 transition-colors">Energy</p>
                                <p className="text-lg font-black text-[#103021]">{product.nutritionalInfo.energy} Cal</p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center group hover:border-emerald-200 transition-colors">
                                <p className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-1 group-hover:text-emerald-600 transition-colors">Iron</p>
                                <p className="text-lg font-black text-[#103021]">{product.nutritionalInfo.iron}mg</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                <span className="w-8 h-[1px] bg-slate-200"></span>
                                Product Description
                            </h3>
                            <p className="text-slate-600 leading-relaxed font-bold">
                                {product.description}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                            <div className="space-y-4">
                                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Highlights</h3>
                                <div className="space-y-3">
                                    {product.usp?.map((item, index) => (
                                        <div key={index} className="flex items-center gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-600"></div>
                                            <p className="text-xs text-slate-700 font-bold">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Standard Prep</h3>
                                <p className="text-xs text-slate-700 font-black flex items-center gap-2 bg-emerald-50 w-fit px-3 py-1.5 rounded-lg border border-emerald-100">
                                    Ratio: {product.reconstitutionRatio}
                                </p>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-slate-100">
                            {cartItem ? (
                                <div className="space-y-4 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                                    <div className="flex items-center justify-between">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Quantity in Bag</label>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-white px-3 py-1 rounded-lg border border-slate-100">Subtotal: {formatCurrency(cartItem.quantity * product.price)}</span>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="flex items-center border-2 border-emerald-100 rounded-2xl bg-white p-1 shadow-sm">
                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                onClick={() => cartItem.quantity > 1 ? updateQuantity(product.id, cartItem.quantity - 1) : removeItem(product.id)}
                                                className="h-10 w-10 hover:bg-emerald-50 rounded-xl"
                                            >
                                                {cartItem.quantity === 1 ? <X className="w-4 h-4 text-red-500" /> : <Minus className="w-4 h-4" />}
                                            </Button>
                                            <span className="w-12 text-center font-black text-[#103021]">{cartItem.quantity}</span>
                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}
                                                className="h-10 w-10 hover:bg-emerald-50 rounded-xl"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </Button>
                                        </div>
                                        <div className="flex items-center gap-2 text-emerald-600">
                                            <ShoppingCart className="w-4 h-4" />
                                            <p className="text-[10px] font-black uppercase tracking-widest">Added to Bag</p>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <Button
                                    onClick={() => {
                                        addItem(product);
                                        toast.success(`${product.name} added to cart!`);
                                    }}
                                    size="lg"
                                    className="w-full bg-[#103021] hover:bg-black text-white font-black text-xs uppercase tracking-[0.2em] py-8 h-auto rounded-[2rem] shadow-2xl shadow-emerald-900/20 transition-all hover:-translate-y-1 active:scale-95"
                                >
                                    <ShoppingCart className="w-5 h-5 mr-3" />
                                    Add to Shopping Bag
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
