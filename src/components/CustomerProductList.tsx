import { useState, useEffect } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search, ShoppingCart, Plus, Minus, X } from "lucide-react";
import { Product } from "../types/product";
import productService from "../services/product.service";
import { toast } from "sonner";
import { getImageUrl } from "../utils/imageHelper";
import { useCartStore } from "../store/cartStore";

interface CustomerProductListProps {
    onProductClick: (product: Product) => void;
}

export function CustomerProductList({
    onProductClick
}: CustomerProductListProps) {
    const [products, setProducts] = useState<Product[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string>("all");

    const { items: cartItems, addItem, updateQuantity, removeItem } = useCartStore();

    useEffect(() => {
        loadProducts();
    }, []);

    useEffect(() => {
        filterProducts();
    }, [searchQuery, selectedCategory, products]);

    const loadProducts = async () => {
        try {
            setIsLoading(true);
            const data = await productService.getProducts();
            setProducts(data);
            setFilteredProducts(data);
        } catch (error: any) {
            toast.error("Failed to load products");
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const filterProducts = () => {
        let filtered = products;

        if (searchQuery) {
            filtered = filtered.filter(
                (p) =>
                    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    p.category.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (selectedCategory !== "all") {
            filtered = filtered.filter((p) => p.category === selectedCategory);
        }

        setFilteredProducts(filtered);
    };

    const categories = ["all", ...new Set(products.map((p) => p.category))];

    const getCartItem = (productId: string) => {
        return cartItems.find(item => item.id === productId);
    };

    return (
        <div className="space-y-6 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 w-full">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Browse Products</h2>
                    <p className="text-gray-600 mt-1">
                        Select products and add them to your cart
                    </p>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-12"
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto">
                    {categories.map((category) => (
                        <Button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            variant={selectedCategory === category ? "default" : "outline"}
                            size="sm"
                            className={
                                selectedCategory === category
                                    ? "bg-[#103021] hover:bg-[#1a4a32] text-white"
                                    : ""
                            }
                        >
                            {category === "all" ? "All" : category}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Products Grid */}
            {isLoading ? (
                <div className="text-center py-12 text-gray-500">Loading products...</div>
            ) : filteredProducts.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                    <p>No products found</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map((product) => {
                        const cartItem = getCartItem(product.id);
                        return (
                            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                                <div
                                    className="aspect-square bg-white relative cursor-pointer"
                                    onClick={() => onProductClick(product)}
                                >
                                    {product.image ? (
                                        <img
                                            src={getImageUrl(product.image, 'medium')}
                                            alt={product.name}
                                            className="w-full h-full object-contain transition-transform hover:scale-105 duration-300"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                                            No Image
                                        </div>
                                    )}
                                    <div className="absolute top-2 right-2">
                                        <span className="bg-[#103021] text-white text-xs px-2.5 py-1 rounded-full font-medium">
                                            {product.category}
                                        </span>
                                    </div>
                                </div>
                                <CardContent className="p-4">
                                    <h3
                                        className="font-bold text-lg text-gray-900 mb-2 cursor-pointer hover:text-[#103021]"
                                        onClick={() => onProductClick(product)}
                                    >
                                        {product.name}
                                    </h3>
                                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                                        {product.description}
                                    </p>

                                    {cartItem ? (
                                        <div className="flex items-center justify-between bg-gray-50 rounded-lg p-1 border border-gray-200">
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                onClick={() => cartItem.quantity > 1 ? updateQuantity(product.id, cartItem.quantity - 1) : removeItem(product.id)}
                                                className="h-8 w-8 p-0"
                                            >
                                                {cartItem.quantity === 1 ? <X className="w-4 h-4 text-red-500" /> : <Minus className="w-4 h-4" />}
                                            </Button>
                                            <span className="font-bold text-sm">{cartItem.quantity} in cart</span>
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}
                                                className="h-8 w-8 p-0"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    ) : (
                                        <Button
                                            onClick={() => {
                                                addItem(product);
                                                toast.success(`${product.name} added to cart`);
                                            }}
                                            className="w-full bg-[#103021] hover:bg-[#1a4a32] text-white font-bold"
                                        >
                                            <ShoppingCart className="w-4 h-4 mr-2" />
                                            Add to Cart
                                        </Button>
                                    )}
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
