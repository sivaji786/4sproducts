import { useState, useRef } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { getImageUrl } from "../../utils/imageHelper";
import { ProductImage } from "../../types/product";

interface MultiImageUploadProps {
    existingGallery: ProductImage[];
    onImagesChange: (newFiles: File[], removeIds: string[]) => void;
    label?: string;
}

export function MultiImageUpload({
    existingGallery,
    onImagesChange,
    label = "Product Gallery",
}: MultiImageUploadProps) {
    const [newImages, setNewImages] = useState<{ file: File; preview: string }[]>([]);
    const [removedIds, setRemovedIds] = useState<string[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length > 0) {
            const newEntries = files.map((file) => ({
                file,
                preview: URL.createObjectURL(file),
            }));
            const updatedNewImages = [...newImages, ...newEntries];
            setNewImages(updatedNewImages);
            onImagesChange(
                updatedNewImages.map((img) => img.file),
                removedIds
            );
        }
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const removeNewImage = (index: number) => {
        const updated = [...newImages];
        URL.revokeObjectURL(updated[index].preview);
        updated.splice(index, 1);
        setNewImages(updated);
        onImagesChange(
            updated.map((img) => img.file),
            removedIds
        );
    };

    const removeExistingImage = (id: string) => {
        const updatedRemovedIds = [...removedIds, id];
        setRemovedIds(updatedRemovedIds);
        onImagesChange(
            newImages.map((img) => img.file),
            updatedRemovedIds
        );
    };

    const undoRemoveExisting = (id: string) => {
        const updatedRemovedIds = removedIds.filter((rid) => rid !== id);
        setRemovedIds(updatedRemovedIds);
        onImagesChange(
            newImages.map((img) => img.file),
            updatedRemovedIds
        );
    };



    return (
        <div className="space-y-4">
            <Label>{label}</Label>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {/* Existing Images */}
                {existingGallery.map((img) => {
                    const isRemoved = removedIds.includes(img.id);
                    return (
                        <div
                            key={img.id}
                            className={`relative aspect-square rounded-xl overflow-hidden border-2 ${isRemoved ? "border-red-200 opacity-50" : "border-slate-100"
                                }`}
                        >
                            <img
                                src={getImageUrl(img.imagePath, 'thumb')}
                                alt="Gallery"
                                className="w-full h-full object-cover"
                            />
                            {isRemoved ? (
                                <div className="absolute inset-0 bg-red-50/60 backdrop-blur-[2px] flex items-center justify-center">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => undoRemoveExisting(img.id)}
                                        className="text-xs h-7 px-2"
                                    >
                                        Undo
                                    </Button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => removeExistingImage(img.id)}
                                    className="absolute top-1.5 right-1.5 bg-red-500 text-white rounded-lg p-1 hover:bg-red-600 transition-colors shadow-lg"
                                >
                                    <X className="w-3.5 h-3.5" />
                                </button>
                            )}
                        </div>
                    );
                })}

                {/* New Images Previews */}
                {newImages.map((img, index) => (
                    <div
                        key={index}
                        className="relative aspect-square rounded-xl overflow-hidden border-2 border-emerald-100 bg-emerald-50/30"
                    >
                        <img src={img.preview} alt="New preview" className="w-full h-full object-cover" />
                        <button
                            type="button"
                            onClick={() => removeNewImage(index)}
                            className="absolute top-1.5 right-1.5 bg-slate-800/80 text-white rounded-lg p-1 hover:bg-slate-900 transition-colors shadow-lg"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                        <div className="absolute bottom-0 inset-x-0 bg-emerald-500 text-white text-[9px] font-black uppercase text-center py-0.5">
                            New Image
                        </div>
                    </div>
                ))}

                {/* Upload Trigger */}
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="aspect-square rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center hover:border-slate-300 hover:bg-slate-50 transition-all group"
                >
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center mb-2 group-hover:bg-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-slate-100">
                        <Upload className="w-5 h-5 text-slate-400 group-hover:text-emerald-600" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-slate-600">
                        Add More
                    </span>
                </button>
            </div>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="hidden"
            />

            {removedIds.length > 0 && (
                <p className="text-xs text-red-500 font-medium italic">
                    * {removedIds.length} images will be permanently removed after saving.
                </p>
            )}
        </div>
    );
}
