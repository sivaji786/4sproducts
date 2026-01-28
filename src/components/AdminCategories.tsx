import { useState, useEffect } from "react";
import productService from "../services/product.service";
import { Product } from "../types/product";
import {
    Layers,
    Package,
    Search,
    Loader2,
    ChevronRight,
    Filter
} from "lucide-react";
import { Button } from "./ui/button";

export function AdminCategories() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const data = await productService.getProducts();
                setProducts(data);
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const categories = Array.from(new Set(products.map(p => p.category))).sort();
    const categoryStats = categories.map(cat => ({
        name: cat,
        count: products.filter(p => p.category === cat).length,
        avgPrice: products.filter(p => p.category === cat).reduce((acc, p) => acc + p.price, 0) / products.filter(p => p.category === cat).length
    }));

    const filteredCategories = categoryStats.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return (
            <div className="flex items-center justify-center p-12">
                <Loader2 className="w-8 h-8 animate-spin text-[#103021]" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search categories..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103021] focus:border-transparent"
                    />
                </div>
                <div className="text-gray-600 text-sm font-medium">
                    {categories.length} Total Categories
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCategories.map((cat, idx) => (
                    <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group">
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                                    <Layers className="w-6 h-6" />
                                </div>
                                <div className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold">
                                    ID: {idx + 1}
                                </div>
                            </div>

                            <h3 className="font-bold text-lg text-gray-900 mb-1">{cat.name}</h3>
                            <p className="text-sm text-gray-500 mb-6">Grouping for {cat.count} products in the catalog.</p>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-50 p-3 rounded-lg">
                                    <p className="text-xs text-gray-400 uppercase font-bold mb-1">Products</p>
                                    <div className="flex items-center gap-2">
                                        <Package className="w-4 h-4 text-gray-400" />
                                        <span className="font-bold text-gray-900">{cat.count}</span>
                                    </div>
                                </div>
                                <div className="bg-gray-50 p-3 rounded-lg">
                                    <p className="text-xs text-gray-400 uppercase font-bold mb-1">Avg Price</p>
                                    <p className="font-bold text-gray-900">₹{cat.avgPrice.toFixed(0)}</p>
                                </div>
                            </div>
                        </div>

                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center group-hover:bg-blue-50/30 transition-colors">
                            <button className="text-sm font-bold text-[#103021] hover:underline flex items-center">
                                View Products
                                <ChevronRight className="w-4 h-4 ml-1" />
                            </button>
                            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600">
                                <Filter className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
