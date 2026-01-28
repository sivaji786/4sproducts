import { useState } from "react";
import { Vendor } from "../../types/vendor";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { mockVendorCategories } from "../../data/mockData";
import { toast } from "sonner@2.0.3";
import { Plus, X } from "lucide-react";

interface VendorFormProps {
  mode: "add" | "edit";
  initialVendor?: Vendor;
  onSubmit: (vendor: Vendor) => void;
  onCancel: () => void;
}

export function VendorForm({ mode, initialVendor, onSubmit, onCancel }: VendorFormProps) {
  const [formData, setFormData] = useState<Vendor>(
    initialVendor || {
      id: `VEN-${Date.now()}`,
      name: "",
      contactPerson: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      gstNumber: "",
      category: "",
      status: "pending",
      rating: 0,
      totalOrders: 0,
      joinedDate: new Date().toISOString().split('T')[0],
      products: [],
      paymentTerms: "",
      notes: "",
    }
  );

  const [newProduct, setNewProduct] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = () => {
    if (newProduct.trim()) {
      setFormData((prev) => ({
        ...prev,
        products: [...prev.products, newProduct.trim()],
      }));
      setNewProduct("");
    }
  };

  const handleRemoveProduct = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      products: prev.products.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim()) {
      toast.error("Please enter vendor name");
      return;
    }
    if (!formData.contactPerson.trim()) {
      toast.error("Please enter contact person name");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!formData.phone.trim()) {
      toast.error("Please enter phone number");
      return;
    }
    if (!formData.category) {
      toast.error("Please select a category");
      return;
    }

    onSubmit(formData);
    toast.success(
      mode === "add" ? "Vendor added successfully!" : "Vendor updated successfully!"
    );
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow border border-gray-200 p-6 md:p-8">
      <div className="space-y-8">
        {/* Basic Information */}
        <div>
          <h2 className="text-gray-900 mb-6">Basic Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name">
                Vendor Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter vendor name"
                required
              />
            </div>

            <div>
              <Label htmlFor="contactPerson">
                Contact Person <span className="text-red-500">*</span>
              </Label>
              <Input
                id="contactPerson"
                name="contactPerson"
                value={formData.contactPerson}
                onChange={handleChange}
                placeholder="Enter contact person name"
                required
              />
            </div>

            <div>
              <Label htmlFor="email">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="vendor@example.com"
                required
              />
            </div>

            <div>
              <Label htmlFor="phone">
                Phone <span className="text-red-500">*</span>
              </Label>
              <Input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </div>

            <div>
              <Label htmlFor="category">
                Category <span className="text-red-500">*</span>
              </Label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#103021] focus:ring-offset-2"
                required
              >
                <option value="">Select category</option>
                {mockVendorCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="status">Status</Label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#103021] focus:ring-offset-2"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </div>

        {/* Address Information */}
        <div>
          <h2 className="text-gray-900 mb-6">Address Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter street address"
              />
            </div>

            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
              />
            </div>

            <div>
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Enter state"
              />
            </div>

            <div>
              <Label htmlFor="pincode">Pincode</Label>
              <Input
                id="pincode"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="Enter pincode"
              />
            </div>

            <div>
              <Label htmlFor="gstNumber">GST Number</Label>
              <Input
                id="gstNumber"
                name="gstNumber"
                value={formData.gstNumber}
                onChange={handleChange}
                placeholder="Enter GST number"
              />
            </div>
          </div>
        </div>

        {/* Business Details */}
        <div>
          <h2 className="text-gray-900 mb-6">Business Details</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="paymentTerms">Payment Terms</Label>
              <Input
                id="paymentTerms"
                name="paymentTerms"
                value={formData.paymentTerms}
                onChange={handleChange}
                placeholder="e.g., Net 30 days"
              />
            </div>

            <div>
              <Label htmlFor="rating">Rating (1-5)</Label>
              <Input
                id="rating"
                name="rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={handleChange}
                placeholder="Enter rating"
              />
            </div>

            <div>
              <Label htmlFor="totalOrders">Total Orders</Label>
              <Input
                id="totalOrders"
                name="totalOrders"
                type="number"
                min="0"
                value={formData.totalOrders}
                onChange={handleChange}
                placeholder="Enter total orders"
              />
            </div>

            <div>
              <Label htmlFor="joinedDate">Joined Date</Label>
              <Input
                id="joinedDate"
                name="joinedDate"
                type="date"
                value={formData.joinedDate}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* Products Supplied */}
        <div>
          <h2 className="text-gray-900 mb-6">Products Supplied</h2>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Input
                value={newProduct}
                onChange={(e) => setNewProduct(e.target.value)}
                placeholder="Add product name"
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddProduct();
                  }
                }}
              />
              <Button
                type="button"
                onClick={handleAddProduct}
                className="bg-[#103021] hover:bg-[#1a4a32] text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add
              </Button>
            </div>

            {formData.products.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.products.map((product, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-50 text-purple-700 border border-purple-200"
                  >
                    {product}
                    <button
                      type="button"
                      onClick={() => handleRemoveProduct(index)}
                      className="hover:text-purple-900"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Notes */}
        <div>
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Additional notes about the vendor"
            rows={4}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4">
          <Button
            type="submit"
            className="bg-[#103021] hover:bg-[#1a4a32] text-white"
          >
            {mode === "add" ? "Add Vendor" : "Save Changes"}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </div>
    </form>
  );
}
