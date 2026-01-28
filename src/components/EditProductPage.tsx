import { Product } from "../types/product";
import { Header } from "./Header";
import { ProductForm } from "./common/ProductForm";
import { toast } from "sonner@2.0.3";

interface EditProductPageProps {
  product: Product;
  onBack: () => void;
  onSave: (product: Product) => void;
  onLogout: () => void;
  onViewPublicSite: () => void;
}

export function EditProductPage({ product, onBack, onSave, onLogout, onViewPublicSite }: EditProductPageProps) {
  const handleSubmit = (updatedProduct: Product) => {
    onSave(updatedProduct);
    toast.success("Product updated successfully!", {
      description: `${updatedProduct.name} has been updated.`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header isAdmin onLogout={onLogout} />
      
      <main className="flex-1">
        <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-gray-900">Edit Product</h1>
            <p className="text-gray-600 mt-1">Update product information</p>
          </div>

          {/* Product Form */}
          <ProductForm
            mode="edit"
            initialProduct={product}
            onSubmit={handleSubmit}
            onCancel={onBack}
          />
        </div>
      </main>
    </div>
  );
}