import { Vendor } from "../types/vendor";
import { Header } from "./Header";
import { Button } from "./ui/button";
import { ArrowLeft, Edit, ExternalLink, Star, MapPin, Phone, Mail, FileText, Package } from "lucide-react";
import { Label } from "./ui/label";
import { getVendorStatusColor } from "../data/mockData";

interface ViewVendorPageProps {
  vendor: Vendor;
  onBack: () => void;
  onEdit: () => void;
  onLogout: () => void;
  onViewPublicSite: () => void;
}

export function ViewVendorPage({ vendor, onBack, onEdit, onLogout }: ViewVendorPageProps) {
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
              Back to Vendor Management
            </Button>
            <Button
              onClick={onEdit}
              className="bg-[#103021] hover:bg-[#1a4a32] text-white gap-2"
            >
              <Edit className="w-4 h-4" />
              Edit Vendor
            </Button>
          </div>

          {/* Vendor Details Card */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6 md:p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-gray-900 mb-2">{vendor.name}</h1>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm capitalize ${getVendorStatusColor(vendor.status)}`}>
                  {vendor.status}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="text-xl text-gray-900">{vendor.rating}</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Information */}
              <div className="space-y-6">
                <div>
                  <Label className="text-gray-600 mb-3 block">Contact Information</Label>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-gray-900">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                        <Phone className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Phone</p>
                        <p>{vendor.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-900">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                        <Mail className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p>{vendor.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-900">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Contact Person</p>
                        <p>{vendor.contactPerson}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-gray-600">Category</Label>
                  <p className="text-gray-900 mt-2">{vendor.category}</p>
                </div>

                <div>
                  <Label className="text-gray-600">Payment Terms</Label>
                  <p className="text-gray-900 mt-2">{vendor.paymentTerms}</p>
                </div>
              </div>

              {/* Business Information */}
              <div className="space-y-6">
                <div>
                  <Label className="text-gray-600 mb-3 block">Business Address</Label>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-gray-900">{vendor.address}</p>
                    <p className="text-gray-900 mt-1">{vendor.city}, {vendor.state} - {vendor.pincode}</p>
                  </div>
                </div>

                <div>
                  <Label className="text-gray-600">GST Number</Label>
                  <p className="text-gray-900 mt-2">{vendor.gstNumber}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-600">Total Orders</Label>
                    <p className="text-gray-900 text-2xl mt-2">{vendor.totalOrders}</p>
                  </div>
                  <div>
                    <Label className="text-gray-600">Joined Date</Label>
                    <p className="text-gray-900 mt-2">
                      {new Date(vendor.joinedDate).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8 mt-8 space-y-6">
              {/* Products Supplied */}
              <div>
                <Label className="text-gray-600 flex items-center gap-2 mb-4">
                  <Package className="w-5 h-5" />
                  Products Supplied
                </Label>
                <div className="flex flex-wrap gap-2">
                  {vendor.products.map((product, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1.5 rounded-lg bg-purple-50 text-purple-700 border border-purple-200"
                    >
                      {product}
                    </span>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <Label className="text-gray-600 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Notes
                </Label>
                <p className="text-gray-900 mt-3 bg-gray-50 p-4 rounded-lg border border-gray-200">{vendor.notes}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
