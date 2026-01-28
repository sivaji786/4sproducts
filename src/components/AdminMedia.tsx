import { useState, useEffect } from "react";
import productService from "../services/product.service";
import { Product } from "../types/product";
import { getImageUrl } from "../utils/imageHelper";
import {
    Image as ImageIcon,
    Search,
    Loader2,
    ExternalLink,
    Download,
    Trash2
} from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface MediaItem {
    url: string;
    thumbnail: string;
    name: string;
    productName: string;
    productId: string;
    type: "primary" | "gallery";
}

export function AdminMedia() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const data = await productService.getProducts();
                setProducts(data);
            } catch (error) {
                console.error("Failed to fetch products for media:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const allMedia: MediaItem[] = [];
    products.forEach(p => {
        // Add primary image
        if (p.image) {
            const imgPath = typeof p.image === 'string' ? p.image : '';
            allMedia.push({
                url: getImageUrl(p.image, 'large'),
                thumbnail: getImageUrl(p.image, 'thumb'),
                name: imgPath.split('/').pop() || "image",
                productName: p.name,
                productId: p.id,
                type: "primary"
            });
        }
        // Add gallery images
        p.gallery?.forEach(img => {
            allMedia.push({
                url: getImageUrl(img.imagePath, 'large'),
                thumbnail: getImageUrl(img.imagePath, 'thumb'),
                name: img.imagePath.split('/').pop() || "image",
                productName: p.name,
                productId: p.id,
                type: "gallery"
            });
        });
    });

    const filteredMedia = allMedia.filter(m =>
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.productName.toLowerCase().includes(searchQuery.toLowerCase())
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
                        placeholder="Search images by name or product..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103021] focus:border-transparent"
                    />
                </div>
                <div className="text-gray-600 text-sm font-medium">
                    {filteredMedia.length} Media Items
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {filteredMedia.map((media, idx) => (
                    <div
                        key={idx}
                        className="group relative aspect-square rounded-xl overflow-hidden border border-gray-200 bg-gray-50 cursor-pointer hover:border-[#103021] transition-all"
                        onClick={() => setSelectedMedia(media)}
                    >
                        <img
                            src={media.thumbnail}
                            alt={media.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                                <ExternalLink className="w-5 h-5" />
                            </Button>
                        </div>
                        {media.type === 'primary' && (
                            <div className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">
                                PRIMARY
                            </div>
                        )}
                    </div>
                ))}

                {filteredMedia.length === 0 && (
                    <div className="col-span-full py-12 text-center text-gray-500">
                        <ImageIcon className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                        No media found matching your search.
                    </div>
                )}
            </div>

            {/* Media Detail Modal */}
            {selectedMedia && (
                <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelectedMedia(null)}>
                    <div className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden flex flex-col md:flex-row max-h-[90vh]" onClick={e => e.stopPropagation()}>
                        <div className="flex-1 bg-gray-100 flex items-center justify-center overflow-hidden h-96 md:h-auto">
                            <img src={selectedMedia.url} alt={selectedMedia.name} className="max-w-full max-h-full object-contain" />
                        </div>
                        <div className="w-full md:w-80 p-6 flex flex-col space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1">Image Details</h3>
                                <p className="text-sm text-gray-500 truncate">{selectedMedia.name}</p>
                            </div>

                            <div className="space-y-4 text-sm">
                                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                                    <p className="text-gray-400 font-bold text-[10px] uppercase mb-1">Linked Product</p>
                                    <p className="font-bold text-gray-900">{selectedMedia.productName}</p>
                                    <p className="text-xs text-blue-600 mt-1 cursor-pointer hover:underline">View Product Details</p>
                                </div>

                                <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                                    <p className="text-gray-400 font-bold text-[10px] uppercase mb-1">Upload Type</p>
                                    <p className="font-bold text-gray-900 capitalize">{selectedMedia.type} Image</p>
                                </div>
                            </div>

                            <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col gap-3">
                                <Button className="w-full" variant="outline">
                                    <Download className="w-4 h-4 mr-2" />
                                    Download
                                </Button>
                                <Button className="w-full bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 border-none">
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Delete Permanently
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
