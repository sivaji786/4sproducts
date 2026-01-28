import { Vendor } from "../types/vendor";
import { Header } from "./Header";
import { VendorForm } from "./common/VendorForm";
import { toast } from "sonner@2.0.3";

interface EditVendorPageProps {
  vendor: Vendor;
  onBack: () => void;
  onSave: (vendor: Vendor) => void;
  onLogout: () => void;
  onViewPublicSite: () => void;
}

export function EditVendorPage({ vendor, onBack, onSave, onLogout }: EditVendorPageProps) {
  const handleSubmit = (updatedVendor: Vendor) => {
    onSave(updatedVendor);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header isAdmin onLogout={onLogout} />
      
      <main className="flex-1">
        <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-gray-900">Edit Vendor</h1>
            <p className="text-gray-600 mt-1">Update vendor information</p>
          </div>

          {/* Vendor Form */}
          <VendorForm
            mode="edit"
            initialVendor={vendor}
            onSubmit={handleSubmit}
            onCancel={onBack}
          />
        </div>
      </main>
    </div>
  );
}
