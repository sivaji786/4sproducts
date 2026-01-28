import { Product } from "../types/product";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowRight, ShoppingCart } from "lucide-react";
import { getImageUrl } from "../utils/imageHelper";
import { useCartStore } from "../store/cartStore";
import { toast } from "sonner";
import { formatCurrency } from "../utils/format";

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div
      className="group cursor-pointer bg-white rounded-[1.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:border-[#ffd600]"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick();
        }
      }}
    >
      <div className="relative h-48 overflow-hidden bg-slate-50">
        <ImageWithFallback
          src={getImageUrl(product.image, 'medium')}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Category Soft Badge */}
        <div className="absolute bottom-4 left-4">
          <div className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider text-[#103021] shadow-md border border-[#ffd600]/20">
            {product.category}
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1 text-left">
            <h3 className="text-[#103021] text-lg font-black mb-1 group-hover:text-emerald-700 transition-colors leading-tight line-clamp-1">{product.name}</h3>
            <p className="text-slate-500 text-[11px] line-clamp-2 leading-relaxed font-medium">{product.description}</p>
          </div>
          <div className="text-right ml-4">
            <p className="text-xl font-black text-emerald-700">{formatCurrency(product.price)}</p>
          </div>
        </div>

        {/* Nutritional Micro-stats */}
        <div className="flex items-center gap-4 py-3 mb-5 border-y border-slate-50">
          <div className="flex flex-col">
            <span className="text-[8px] font-black uppercase tracking-widest text-slate-300 leading-none mb-1">Protein</span>
            <span className="text-xs font-black text-[#103021]">{product.nutritionalInfo.protein}g</span>
          </div>
          <div className="w-[1px] h-6 bg-slate-100"></div>
          <div className="flex flex-col">
            <span className="text-[8px] font-black uppercase tracking-widest text-slate-300 leading-none mb-1">Energy</span>
            <span className="text-xs font-black text-[#103021]">{product.nutritionalInfo.energy} Cal</span>
          </div>
          <div className="w-[1px] h-6 bg-slate-100"></div>
          <div className="flex flex-col">
            <span className="text-[8px] font-black uppercase tracking-widest text-slate-300 leading-none mb-1">Iron</span>
            <span className="text-xs font-black text-orange-600">{product.nutritionalInfo.iron}mg</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-[#103021] hover:bg-black text-white px-4 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-[0.1em] transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/10 active:scale-95 group/btn"
          >
            <ShoppingCart className="h-4 w-4 transition-transform group-hover/btn:-rotate-12" />
            Add to Cart
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="w-12 h-12 flex items-center justify-center rounded-2xl border-2 border-slate-100 text-slate-400 hover:border-[#103021] hover:text-[#103021] hover:bg-slate-50 transition-all shrink-0"
            aria-label={`View details for ${product.name}`}
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
