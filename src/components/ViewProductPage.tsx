import { Product } from "../types/product";
import { getImageUrl } from "../utils/imageHelper";
import { Header } from "./Header";
import { Button } from "./ui/button";
import { ArrowLeft, Edit, ExternalLink } from "lucide-react";
import { Label } from "./ui/label";

interface ViewProductPageProps {
  product: Product;
  onBack: () => void;
  onEdit: () => void;
  onLogout: () => void;
  onViewPublicSite: () => void;
}

export function ViewProductPage({ product, onBack, onEdit, onLogout, onViewPublicSite }: ViewProductPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header isAdmin onLogout={onLogout} />

      <main className="flex-1">
        <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6 py-8">
          {/* Header with Actions */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <Button
              onClick={onBack}
              variant="outline"
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Product Management
            </Button>
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={onEdit}
                className="bg-[#103021] hover:bg-[#1a4a32] text-white gap-2"
              >
                <Edit className="w-4 h-4" />
                Edit Product
              </Button>
              <Button
                onClick={onViewPublicSite}
                variant="outline"
                className="gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                View on Public Site
              </Button>
            </div>
          </div>

          {/* Product Details Card */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6 md:p-8">
            <h1 className="text-gray-900 mb-8">Product Details</h1>

            {/* Product Image and Basic Info */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <img
                  src={getImageUrl(product.image, 'large')}
                  alt={product.name}
                  className="w-full h-80 object-cover rounded-lg border border-gray-200"
                />
              </div>
              <div className="space-y-6">
                <div>
                  <Label className="text-gray-600">Product Name</Label>
                  <p className="text-gray-900 text-xl mt-1">{product.name}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Category</Label>
                  <p className="text-gray-900 mt-1">{product.category}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Price</Label>
                  <p className="text-gray-900 text-xl mt-1">₹{product.price}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Reconstitution Ratio</Label>
                  <p className="text-gray-900 mt-1">{product.reconstitutionRatio}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8 space-y-8">
              {/* Descriptions */}
              <div className="space-y-6">
                <div>
                  <Label className="text-gray-600">Short Description</Label>
                  <p className="text-gray-900 mt-2">{product.description}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Full Description</Label>
                  <p className="text-gray-900 mt-2">{product.fullDescription}</p>
                </div>
              </div>

              {/* Nutritional Information */}
              <div>
                <Label className="text-gray-600 mb-4 block">Nutritional Information (per 100g)</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600">Energy</p>
                    <p className="text-gray-900 text-lg mt-1">{product.nutritionalInfo.energy} kcal</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600">Protein</p>
                    <p className="text-gray-900 text-lg mt-1">{product.nutritionalInfo.protein}g</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600">Carbohydrate</p>
                    <p className="text-gray-900 text-lg mt-1">{product.nutritionalInfo.carbohydrate}g</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600">Fat</p>
                    <p className="text-gray-900 text-lg mt-1">{product.nutritionalInfo.fat}g</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600">Fiber</p>
                    <p className="text-gray-900 text-lg mt-1">{product.nutritionalInfo.fiber}g</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600">Sugar</p>
                    <p className="text-gray-900 text-lg mt-1">{product.nutritionalInfo.sugar}g</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600">Added Sugar</p>
                    <p className="text-gray-900 text-lg mt-1">{product.nutritionalInfo.addedSugar}g</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600">Saturated Fat</p>
                    <p className="text-gray-900 text-lg mt-1">{product.nutritionalInfo.saturatedFat}g</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600">Cholesterol</p>
                    <p className="text-gray-900 text-lg mt-1">{product.nutritionalInfo.cholesterol}mg</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600">Iron</p>
                    <p className="text-gray-900 text-lg mt-1">{product.nutritionalInfo.iron}mg</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-sm text-gray-600">Sodium</p>
                    <p className="text-gray-900 text-lg mt-1">{product.nutritionalInfo.sodium}mg</p>
                  </div>
                </div>
              </div>

              {/* Ingredients */}
              <div>
                <Label className="text-gray-600">Ingredients</Label>
                <p className="text-gray-900 mt-2 leading-relaxed">{product.ingredients}</p>
              </div>

              {/* Directions */}
              <div>
                <Label className="text-gray-600">Cooking Directions</Label>
                <ol className="list-decimal list-inside mt-3 space-y-2">
                  {product.directions.map((direction, index) => (
                    <li key={index} className="text-gray-900">{direction}</li>
                  ))}
                </ol>
              </div>

              {/* USP */}
              <div>
                <Label className="text-gray-600">Unique Selling Points</Label>
                <ul className="list-disc list-inside mt-3 space-y-2">
                  {product.usp.map((point, index) => (
                    <li key={index} className="text-gray-900">{point}</li>
                  ))}
                </ul>
              </div>

              {/* Allergen Advice */}
              <div>
                <Label className="text-gray-600">Allergen Advice</Label>
                <p className="text-gray-900 mt-2">{product.allergenAdvice}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}