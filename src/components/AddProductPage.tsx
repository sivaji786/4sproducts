import { Product } from "../types/product";
import { Header } from "./Header";
import { ProductForm } from "./common/ProductForm";
import { toast } from "sonner@2.0.3";

interface AddProductPageProps {
  onBack: () => void;
  onAdd: (product: Product) => void;
  onLogout: () => void;
  onViewPublicSite: () => void;
}

export function AddProductPage({ onBack, onAdd, onLogout, onViewPublicSite }: AddProductPageProps) {
  const handleSubmit = (product: Product) => {
    onAdd(product);
    toast.success("Product added successfully!", {
      description: `${product.name} has been added to your catalog.`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header isAdmin onLogout={onLogout} />
      
      <main className="flex-1">
        <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-gray-900">Add New Product</h1>
            <p className="text-gray-600 mt-1">Create a new product for your catalog</p>
          </div>

          {/* Product Form */}
          <ProductForm mode="add" onSubmit={handleSubmit} onCancel={onBack} />
        </div>
      </main>
    </div>
  );
}