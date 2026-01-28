import { useState, useRef } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { getImageUrl } from "../../utils/imageHelper";

interface ImageUploadProps {
  currentImage?: string;
  onImageChange: (image: File | string) => void;
  label?: string;
  required?: boolean;
}

export function ImageUpload({ currentImage, onImageChange, label = "Product Image", required = false }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | undefined>(getImageUrl(currentImage, 'medium'));
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create a local preview URL
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);
      onImageChange(file);
    }
  };

  const handleRemove = () => {
    setPreview(undefined);
    onImageChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <Label>
        {label} {required && <span className="text-red-500">*</span>}
      </Label>

      {preview ? (
        <div className="relative">
          <img
            src={preview}
            alt="Product preview"
            className="w-full h-64 object-cover rounded-lg border border-gray-200"
          />
          <Button
            type="button"
            onClick={handleRemove}
            variant="destructive"
            size="sm"
            className="absolute top-2 right-2"
          >
            <X className="w-4 h-4 mr-1" />
            Remove
          </Button>
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-gray-400 transition-colors"
        >
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2">Click to upload product image</p>
          <p className="text-sm text-gray-500">PNG, JPG, WEBP up to 10MB</p>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        required={required && !preview}
      />
    </div>
  );
}
