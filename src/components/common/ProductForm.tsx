import { useState } from "react";
import { Product } from "../../types/product";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { ImageUpload } from "./ImageUpload";
import { MultiImageUpload } from "./MultiImageUpload";
import { ArrowLeft, Save, Plus } from "lucide-react";

interface ProductFormProps {
  initialProduct?: Product;
  onSubmit: (product: any) => void;
  onCancel: () => void;
  mode: "add" | "edit";
}

export function ProductForm({ initialProduct, onSubmit, onCancel, mode }: ProductFormProps) {
  const [formData, setFormData] = useState<any>(
    initialProduct || {
      id: `product-${Date.now()}`,
      name: "",
      category: "",
      price: 0,
      description: "",
      fullDescription: "",
      image: "",
      nutritionalInfo: {
        energy: 0,
        protein: 0,
        carbohydrate: 0,
        fat: 0,
        fiber: 0,
        sugar: 0,
        addedSugar: 0,
        saturatedFat: 0,
        cholesterol: 0,
        iron: 0,
        sodium: 0,
      },
      ingredients: "",
      directions: [],
      usp: [],
      allergenAdvice: "",
      reconstitutionRatio: "",
      gallery: [],
      newGallery: [],
      removeGalleryIds: [],
    }
  );

  const handleChange = (field: string, value: any) => {
    if (field.includes(".")) {
      // Handle nested fields like nutritionalInfo.protein
      const [parent, child] = field.split(".");
      setFormData({
        ...formData,
        [parent]: {
          ...(formData[parent as keyof Product] as any),
          [child]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [field]: value,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6 md:p-8 space-y-8">
        {/* Product Image Upload */}
        <div>
          <h2 className="text-gray-900 mb-4">Product Image</h2>
          <ImageUpload
            currentImage={formData.image}
            onImageChange={(url) => handleChange("image", url)}
            required={mode === "add"}
          />
        </div>

        {/* Multi-Image Gallery */}
        <div className="border-t border-gray-200 pt-8">
          <MultiImageUpload
            existingGallery={formData.gallery || []}
            onImagesChange={(newFiles, removeIds) => {
              setFormData({
                ...formData,
                newGallery: newFiles,
                removeGalleryIds: removeIds,
              });
            }}
          />
        </div>

        {/* Basic Information */}
        <div className="border-t border-gray-200 pt-8">
          <h2 className="text-gray-900 mb-4">Basic Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">
                Product Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="e.g., Sambar Premix"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">
                Category <span className="text-red-500">*</span>
              </Label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) => handleChange("category", e.target.value)}
                placeholder="e.g., South Indian, North Indian"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">
                Price (₹) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => handleChange("price", parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ratio">
                Reconstitution Ratio <span className="text-red-500">*</span>
              </Label>
              <Input
                id="ratio"
                value={formData.reconstitutionRatio}
                onChange={(e) => handleChange("reconstitutionRatio", e.target.value)}
                placeholder="e.g., 1:10"
                required
              />
            </div>
          </div>
        </div>

        {/* Descriptions */}
        <div className="border-t border-gray-200 pt-8">
          <h2 className="text-gray-900 mb-4">Descriptions</h2>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="description">
                Short Description <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                rows={2}
                placeholder="Brief product description for catalog listing"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fullDescription">
                Full Description <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="fullDescription"
                value={formData.fullDescription}
                onChange={(e) => handleChange("fullDescription", e.target.value)}
                rows={4}
                placeholder="Detailed product description for product page"
                required
              />
            </div>
          </div>
        </div>

        {/* Nutritional Information */}
        <div className="border-t border-gray-200 pt-8">
          <h2 className="text-gray-900 mb-4">Nutritional Information (per 100g)</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <Label htmlFor="energy">
                Energy (kcal) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="energy"
                type="number"
                step="0.01"
                value={formData.nutritionalInfo.energy}
                onChange={(e) => handleChange("nutritionalInfo.energy", parseFloat(e.target.value) || 0)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="protein">
                Protein (g) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="protein"
                type="number"
                step="0.01"
                value={formData.nutritionalInfo.protein}
                onChange={(e) => handleChange("nutritionalInfo.protein", parseFloat(e.target.value) || 0)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="carbohydrate">
                Carbohydrate (g) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="carbohydrate"
                type="number"
                step="0.01"
                value={formData.nutritionalInfo.carbohydrate}
                onChange={(e) => handleChange("nutritionalInfo.carbohydrate", parseFloat(e.target.value) || 0)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fat">
                Fat (g) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="fat"
                type="number"
                step="0.01"
                value={formData.nutritionalInfo.fat}
                onChange={(e) => handleChange("nutritionalInfo.fat", parseFloat(e.target.value) || 0)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fiber">
                Fiber (g) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="fiber"
                type="number"
                step="0.01"
                value={formData.nutritionalInfo.fiber}
                onChange={(e) => handleChange("nutritionalInfo.fiber", parseFloat(e.target.value) || 0)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sugar">
                Sugar (g) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="sugar"
                type="number"
                step="0.01"
                value={formData.nutritionalInfo.sugar}
                onChange={(e) => handleChange("nutritionalInfo.sugar", parseFloat(e.target.value) || 0)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="addedSugar">
                Added Sugar (g) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="addedSugar"
                type="number"
                step="0.01"
                value={formData.nutritionalInfo.addedSugar}
                onChange={(e) => handleChange("nutritionalInfo.addedSugar", parseFloat(e.target.value) || 0)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="saturatedFat">
                Saturated Fat (g) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="saturatedFat"
                type="number"
                step="0.01"
                value={formData.nutritionalInfo.saturatedFat}
                onChange={(e) => handleChange("nutritionalInfo.saturatedFat", parseFloat(e.target.value) || 0)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cholesterol">
                Cholesterol (mg) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="cholesterol"
                type="number"
                step="0.01"
                value={formData.nutritionalInfo.cholesterol}
                onChange={(e) => handleChange("nutritionalInfo.cholesterol", parseFloat(e.target.value) || 0)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="iron">
                Iron (mg) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="iron"
                type="number"
                step="0.01"
                value={formData.nutritionalInfo.iron}
                onChange={(e) => handleChange("nutritionalInfo.iron", parseFloat(e.target.value) || 0)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sodium">
                Sodium (mg) <span className="text-red-500">*</span>
              </Label>
              <Input
                id="sodium"
                type="number"
                step="0.01"
                value={formData.nutritionalInfo.sodium}
                onChange={(e) => handleChange("nutritionalInfo.sodium", parseFloat(e.target.value) || 0)}
                required
              />
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <div className="border-t border-gray-200 pt-8">
          <h2 className="text-gray-900 mb-4">Ingredients</h2>
          <div className="space-y-2">
            <Label htmlFor="ingredients">
              Ingredients List <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="ingredients"
              value={formData.ingredients}
              onChange={(e) => handleChange("ingredients", e.target.value)}
              rows={4}
              placeholder="List all ingredients in order of quantity"
              required
            />
            <p className="text-sm text-gray-500">
              Enter ingredients as a comma-separated list
            </p>
          </div>
        </div>

        {/* Allergen Advice */}
        <div className="border-t border-gray-200 pt-8">
          <h2 className="text-gray-900 mb-4">Allergen Information</h2>
          <div className="space-y-2">
            <Label htmlFor="allergenAdvice">
              Allergen Advice <span className="text-red-500">*</span>
            </Label>
            <Input
              id="allergenAdvice"
              value={formData.allergenAdvice}
              onChange={(e) => handleChange("allergenAdvice", e.target.value)}
              placeholder="e.g., Contains Soy, Milk"
              required
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className="border-t border-gray-200 pt-8 flex gap-4 justify-end">
          <Button type="button" onClick={onCancel} variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Cancel
          </Button>
          <Button type="submit" className="bg-[#103021] hover:bg-[#1a4a32] text-white gap-2">
            {mode === "add" ? (
              <>
                <Plus className="w-4 h-4" />
                Add Product
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
