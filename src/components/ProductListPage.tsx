import { useState, useEffect } from "react";
import { ProductCard } from "./ProductCard";
import { Product } from "../types/product";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Award, Leaf, Zap, Shield } from "lucide-react";
import productService from "../services/product.service";

interface ProductListPageProps {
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

export function ProductListPage({
  onProductClick,
  onLoginClick,
  onTermsClick,
  onAboutClick,
  onUserLoginClick,
  currentUser,
  onUserLogout,
  onCartClick,
  onPrivacyClick,
  onDeliveryClick,
  onDisclaimerClick
}: ProductListPageProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productService.getProducts();
        setProducts(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Premium Header */}
      <Header
        onLoginClick={onLoginClick}
        onUserLoginClick={onUserLoginClick}
        currentUser={currentUser}
        onUserLogout={onUserLogout}
        onCartClick={onCartClick}
        onAboutClick={onAboutClick}
      />







      {/* Products Section */}
      <section className="bg-white py-12 sm:py-16 md:py-20">
        <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-block bg-emerald-50 px-5 py-2.5 rounded-full mb-4 border border-emerald-100">
              <span className="text-[#27ae60] font-black text-xs sm:text-sm tracking-widest uppercase">Institutional Supply & Bulk Orders</span>
            </div>
            <h2 className="mb-4 text-slate-900 text-3xl sm:text-4xl font-bold">Comprehensive Product Range</h2>
            <p className="text-slate-600 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-4">
              Our range of professionally processed foods is available for both direct consumers and wholesale partners.
              Every product meets the highest standards of hygiene and nutrition.
            </p>
          </div>

          <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
            {loading ? (
              <div className="col-span-full text-center py-12">
                <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-red-600 border-r-transparent"></div>
                <p className="mt-4 text-slate-600">Loading products...</p>
              </div>
            ) : error ? (
              <div className="col-span-full text-center py-12">
                <p className="text-red-600 mb-4">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Retry
                </button>
              </div>
            ) : products.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-slate-600">No products available at the moment.</p>
              </div>
            ) : (
              products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => onProductClick(product)}
                />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-white py-12 sm:py-16 md:py-20 border-y">
        <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="mb-4 text-slate-900 text-2xl sm:text-4xl font-bold">Why Industry Leaders Choose Star 4S</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-slate-100 text-center hover:border-[#103021] transition-all group">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-emerald-100 group-hover:bg-[#103021] transition-colors">
                <Leaf className="h-8 w-8 text-[#103021] group-hover:text-[#ffd600]" />
              </div>
              <h3 className="text-[#103021] mb-3 font-extrabold text-lg sm:text-xl">Protein Rich</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">Scientifically balanced for maximum nutritional density</p>
            </div>

            <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-slate-100 text-center hover:border-[#103021] transition-all group">
              <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-orange-100 group-hover:bg-[#103021] transition-colors">
                <Zap className="h-8 w-8 text-[#103021] group-hover:text-[#ffd600]" />
              </div>
              <h3 className="text-[#103021] mb-3 font-extrabold text-lg sm:text-xl">Efficient Prep</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">Commercial grade speed without compromising on taste</p>
            </div>

            <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-slate-100 text-center hover:border-[#103021] transition-all group">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-blue-100 group-hover:bg-[#103021] transition-colors">
                <Shield className="h-8 w-8 text-[#103021] group-hover:text-[#ffd600]" />
              </div>
              <h3 className="text-[#103021] mb-3 font-extrabold text-lg sm:text-xl">Safety Gold</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">Certified batch-by-batch excellence and compliance</p>
            </div>

            <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-slate-100 text-center hover:border-[#103021] transition-all group">
              <div className="w-16 h-16 bg-yellow-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-yellow-100 group-hover:bg-[#103021] transition-colors">
                <Award className="h-8 w-8 text-[#103021] group-hover:text-[#ffd600]" />
              </div>
              <h3 className="text-[#103021] mb-3 font-extrabold text-lg sm:text-xl">Global Reach</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">Reliable logistics for both local and international partners</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Info Section - Professionalized */}
      <section className="bg-slate-50 py-20 sm:py-32 relative overflow-hidden">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#103021]/10 to-transparent"></div>
        <div className="absolute -left-20 top-40 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl"></div>

        <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Text Side */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-[2px] bg-[#103021]"></div>
                <span className="text-[#103021] font-black text-xs uppercase tracking-[0.3em]">Corporate Profile</span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-extrabold text-[#103021] mb-10 leading-[1.15] tracking-tight">
                Empowering Global Food <br className="hidden md:block" />
                <span className="text-emerald-700">Networks with Nutrition</span>
              </h2>

              <div className="space-y-8 text-slate-700 text-lg leading-relaxed max-w-2xl">
                <div className="pl-6 border-l-4 border-emerald-500/20 italic text-xl text-slate-600 font-medium">
                  "Professionally managed distribution, sales, and brand promotion with a PAN India network."
                </div>
                <p className="font-medium text-slate-600">
                  Star Trading 4s foods pvt ltd specializes in Channel management of food products, connecting premium instant foods and ready mixes to the global market.
                </p>
                <p className="text-slate-500">
                  We bridge the gap between high-quality staples—including spices, bakery ingredients, and organic cereals—and wholesalers, retailers, and direct consumers. Our mission centers on promoting hygienically processed convenience foods optimized for today's fast-paced lifestyle.
                </p>

                <div className="pt-8 flex flex-wrap gap-10">
                  <div className="flex flex-col">
                    <span className="text-3xl font-black text-[#103021]">PAN India</span>
                    <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Network Reach</span>
                  </div>
                  <div className="w-[1px] h-12 bg-slate-200"></div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-black text-[#103021]">Certified</span>
                    <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Quality Standard</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Cards Side */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-6">
              <div className="p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:border-[#103021]/20 transition-all duration-500 group flex items-start gap-6">
                <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#103021] transition-colors duration-500">
                  <Leaf className="h-8 w-8 text-[#103021] group-hover:text-[#ffd600]" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#103021] mb-2">High Protein</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">Scientifically enhanced nutritional value for modern health standards.</p>
                </div>
              </div>

              <div className="p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:border-[#103021]/20 transition-all duration-500 group flex items-start gap-6">
                <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#103021] transition-colors duration-500">
                  <Zap className="h-8 w-8 text-orange-600 group-hover:text-[#ffd600]" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#103021] mb-2">Quick Cook</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">Ready in 6-10 minutes, optimized for professional efficiency.</p>
                </div>
              </div>

              <div className="p-8 bg-white rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:border-[#103021]/20 transition-all duration-500 group flex items-start gap-6">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#103021] transition-colors duration-500">
                  <Shield className="h-8 w-8 text-blue-600 group-hover:text-[#ffd600]" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#103021] mb-2">Quality Assured</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">FSSAI certified facility monitoring every production batch.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Footer */}
      <Footer onTermsClick={onTermsClick} onAboutClick={onAboutClick} onPrivacyClick={onPrivacyClick} onDeliveryClick={onDeliveryClick} onDisclaimerClick={onDisclaimerClick} />
    </div>
  );
}