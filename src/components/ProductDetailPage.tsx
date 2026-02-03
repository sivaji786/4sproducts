import { Product } from "../types/product";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { getImageUrl } from "../utils/imageHelper";
import { Footer } from "./Footer";
import {
    ArrowLeft,
    Leaf,
    AlertCircle,
    Flame,
    Award,
    ShoppingCart
} from "lucide-react";
import { useCartStore } from "../store/cartStore";
import { formatCurrency } from "../utils/format";
import { toast } from "sonner";
import { Header } from "./Header";

interface ProductDetailPageProps {
    product: Product;
    onBack: () => void;
    onProductClick: (product: Product) => void;
    onLoginClick?: () => void;
    onTermsClick?: () => void;
    onUserLoginClick?: () => void;
    currentUser?: {
        id: string;
        email: string;
        firstName: string;
        lastName: string;
    } | null;
    onUserLogout?: () => void;
    onCartClick?: () => void;
    onAboutClick?: () => void;
    onPrivacyClick?: () => void;
    onDeliveryClick?: () => void;
    onDisclaimerClick?: () => void;
}

export function ProductDetailPage({
    product,
    onBack,
    onTermsClick,
    onAboutClick,
    onLoginClick,
    onUserLoginClick,
    currentUser,
    onUserLogout,
    onCartClick,
    onPrivacyClick,
    onDeliveryClick,
    onDisclaimerClick
}: ProductDetailPageProps) {
    const addItem = useCartStore((state) => state.addItem);

    const handleAddToCart = () => {
        addItem(product);
        toast.success(`${product.name} added to cart!`);
    };

    return (
        <div className="min-h-screen bg-white">
            <Header
                onLoginClick={onLoginClick}
                onUserLoginClick={onUserLoginClick}
                currentUser={currentUser}
                onUserLogout={onUserLogout}
                onCartClick={onCartClick}
                onAboutClick={onAboutClick}
            />

            {/* Product Hero Header */}
            <div className="bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 border-b">
                <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6 py-8 sm:py-12">
                    <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                        {/* Product Image */}
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-green-200 to-emerald-200 rounded-3xl blur-3xl opacity-30 scale-95"></div>
                            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
                                <ImageWithFallback
                                    src={getImageUrl(product.image)}
                                    alt={product.name}
                                    className="h-[300px] sm:h-[400px] md:h-[500px] w-full object-cover"
                                />
                            </div>

                            {/* Floating Stats */}
                            <div className="absolute -bottom-4 sm:-bottom-6 left-4 sm:left-6 right-4 sm:right-6 grid grid-cols-3 gap-2 sm:gap-4">
                                <div className="bg-white rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-xl border border-slate-100 text-center">
                                    <Leaf className="h-4 w-4 sm:h-6 sm:w-6 text-emerald-600 mx-auto mb-1 sm:mb-2" />
                                    <p className="text-[10px] sm:text-xs text-slate-500 mb-0.5 sm:mb-1">Protein</p>
                                    <p className="text-emerald-700 text-xs sm:text-base font-black">{product.nutritionalInfo.protein}g</p>
                                </div>
                                <div className="bg-white rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-xl border border-slate-100 text-center">
                                    <Flame className="h-4 w-4 sm:h-6 sm:w-6 text-orange-600 mx-auto mb-1 sm:mb-2" />
                                    <p className="text-[10px] sm:text-xs text-slate-500 mb-0.5 sm:mb-1">Energy</p>
                                    <p className="text-orange-700 text-xs sm:text-base font-black">{product.nutritionalInfo.energy} Cal</p>
                                </div>
                                <div className="bg-white rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-xl border border-slate-100 text-center">
                                    <Award className="h-4 w-4 sm:h-6 sm:w-6 text-red-600 mx-auto mb-1 sm:mb-2" />
                                    <p className="text-[10px] sm:text-xs text-slate-500 mb-0.5 sm:mb-1">Iron</p>
                                    <p className="text-red-700 text-xs sm:text-base font-black">{product.nutritionalInfo.iron}mg</p>
                                </div>
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="mt-8 sm:mt-0 lg:py-8">
                            <Button
                                variant="ghost"
                                onClick={onBack}
                                className="mb-6 gap-2 text-slate-500 hover:text-[#103021] font-bold"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Products
                            </Button>

                            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6">
                                <Award className="h-3 w-3 sm:h-4 sm:w-4" />
                                <span className="text-xs sm:text-sm font-black uppercase tracking-widest">{product.category}</span>
                            </div>

                            <h1 className="mb-4 sm:mb-6 text-[#103021] text-3xl sm:text-4xl md:text-5xl font-black leading-tight">{product.name}</h1>

                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-4xl font-black text-emerald-700">{formatCurrency(product.price)}</span>
                                <span className="text-slate-400 line-through text-lg">{formatCurrency(product.price * 1.2)}</span>
                                <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-black">20% OFF</span>
                            </div>

                            <p className="text-slate-600 mb-8 text-base sm:text-lg leading-relaxed">
                                {product.description}
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 mb-10">
                                <Button
                                    onClick={handleAddToCart}
                                    className="flex-1 h-16 rounded-2xl bg-[#103021] hover:bg-black text-white font-black text-lg gap-3 shadow-xl shadow-emerald-700/10"
                                >
                                    <ShoppingCart className="h-6 w-6" />
                                    Add to Cart
                                </Button>
                            </div>

                            <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200">
                                <h3 className="text-[#103021] mb-4 sm:mb-6 text-lg sm:text-xl font-bold">Quick Facts</h3>
                                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                                    <div>
                                        <p className="text-slate-500 text-xs sm:text-sm mb-2">Protein Content</p>
                                        <p className="text-slate-900 text-base sm:text-lg font-bold">{product.nutritionalInfo.protein}g <span className="text-xs sm:text-sm text-slate-500 font-normal">/ 100g</span></p>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-xs sm:text-sm mb-2">Iron Content</p>
                                        <p className="text-slate-900 text-base sm:text-lg font-bold">{product.nutritionalInfo.iron}mg <span className="text-xs sm:text-sm text-slate-500 font-normal">/ 100g</span></p>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-xs sm:text-sm mb-2">Energy</p>
                                        <p className="text-slate-900 text-base sm:text-lg font-bold">{product.nutritionalInfo.energy} <span className="text-xs sm:text-sm text-slate-500 font-normal">KCal</span></p>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-xs sm:text-sm mb-2">Reconstitution</p>
                                        <p className="text-slate-900 text-sm sm:text-base font-bold">{product.reconstitutionRatio}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Details Content */}
            <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6 py-12 sm:py-20 bg-white">
                <div className="max-w-4xl mx-auto space-y-16">
                    {/* About */}
                    <section>
                        <h2 className="text-[#103021] text-3xl font-black mb-8 flex items-center gap-4">
                            <span className="w-8 h-[2px] bg-emerald-600"></span>
                            Product Overview
                        </h2>
                        <div className="bg-slate-50 rounded-3xl p-10 border border-slate-100">
                            <p className="text-slate-700 leading-relaxed text-lg">{product.fullDescription}</p>
                        </div>
                    </section>

                    {/* Directions */}
                    <section>
                        <h2 className="text-[#103021] text-3xl font-black mb-8 flex items-center gap-4">
                            <span className="w-8 h-[2px] bg-emerald-600"></span>
                            How to Prepare
                        </h2>
                        <div className="bg-white rounded-3xl p-10 border-2 border-slate-50 shadow-sm">
                            <ol className="space-y-6">
                                {product.directions.map((direction, index) => (
                                    <li key={index} className="flex gap-5">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 font-black">
                                            {index + 1}
                                        </span>
                                        <span className="text-slate-700 pt-2 leading-relaxed text-lg">{direction}</span>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </section>

                    {/* Nutritional Grid */}
                    <section>
                        <h2 className="text-[#103021] text-3xl font-black mb-2 flex items-center gap-4">
                            <span className="w-8 h-[2px] bg-emerald-600"></span>
                            Nutrition
                        </h2>
                        <p className="text-slate-400 mb-8 pl-12 font-medium">Per 100gm serving</p>

                        <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
                                <div className="p-6 border-r border-b border-slate-50">
                                    <p className="text-slate-500 text-xs uppercase font-black tracking-widest mb-2">Energy</p>
                                    <p className="text-[#103021] text-xl font-black">{product.nutritionalInfo.energy} <span className="text-xs text-slate-400 font-medium">kcal</span></p>
                                </div>
                                <div className="p-6 border-r border-b border-slate-50 bg-emerald-50/30">
                                    <p className="text-emerald-700 text-xs uppercase font-black tracking-widest mb-2">Protein</p>
                                    <p className="text-emerald-900 text-xl font-black">{product.nutritionalInfo.protein} <span className="text-xs text-emerald-600 font-medium">g</span></p>
                                </div>
                                <div className="p-6 border-r border-b border-slate-50">
                                    <p className="text-slate-500 text-xs uppercase font-black tracking-widest mb-2">Carbs</p>
                                    <p className="text-[#103021] text-xl font-black">{product.nutritionalInfo.carbohydrate} <span className="text-xs text-slate-400 font-medium">g</span></p>
                                </div>
                                <div className="p-6 border-r border-b border-slate-50">
                                    <p className="text-slate-500 text-xs uppercase font-black tracking-widest mb-2">Fiber</p>
                                    <p className="text-[#103021] text-xl font-black">{product.nutritionalInfo.fiber} <span className="text-xs text-slate-400 font-medium">g</span></p>
                                </div>
                                <div className="p-6 border-b border-slate-50">
                                    <p className="text-slate-500 text-xs uppercase font-black tracking-widest mb-2">Iron</p>
                                    <p className="text-orange-700 text-xl font-black">{product.nutritionalInfo.iron} <span className="text-xs text-orange-400 font-medium">mg</span></p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Allergen */}
                    <section>
                        <div className="bg-orange-50 rounded-3xl p-8 border border-orange-100">
                            <div className="flex items-start gap-4">
                                <AlertCircle className="h-6 w-6 text-orange-600 shrink-0 mt-1" />
                                <div>
                                    <h3 className="text-orange-900 text-xl font-black mb-2">Allergen Advice</h3>
                                    <p className="text-orange-800 font-medium leading-relaxed">{product.allergenAdvice}</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            <Footer onTermsClick={onTermsClick} onAboutClick={onAboutClick} onPrivacyClick={onPrivacyClick} onDeliveryClick={onDeliveryClick} onDisclaimerClick={onDisclaimerClick} />
        </div>
    );
}
