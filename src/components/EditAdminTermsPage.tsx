import { useState } from "react";
import { Header } from "./Header";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { mockTermsAndConditions } from "../data/mockData";
import { TermsAndConditions } from "../types/terms";
import { toast } from "sonner@2.0.3";

interface EditAdminTermsPageProps {
  onBack: () => void;
  onSave: (terms: TermsAndConditions) => void;
  onLogout: () => void;
  onViewPublicSite: () => void;
}

export function EditAdminTermsPage({ onBack, onSave, onLogout }: EditAdminTermsPageProps) {
  const [formData, setFormData] = useState<TermsAndConditions>(mockTermsAndConditions);

  const handleChange = (field: keyof TermsAndConditions, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.introduction.trim()) {
      toast.error("Please enter an introduction");
      return;
    }
    
    onSave(formData);
    toast.success("Terms and Conditions updated successfully!");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header isAdmin onLogout={onLogout} />
      
      <main className="flex-1">
        <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-gray-900">Edit Terms and Conditions</h1>
            <p className="text-gray-600 mt-1">Update your website terms and conditions</p>
          </div>

          {/* Edit Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow border border-gray-200 p-6 md:p-8">
            <div className="space-y-8">
              {/* Basic Information */}
              <div>
                <h2 className="text-gray-900 mb-6">Basic Information</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="lastUpdated">Last Updated Date</Label>
                    <Input
                      id="lastUpdated"
                      value={formData.lastUpdated}
                      onChange={(e) => handleChange("lastUpdated", e.target.value)}
                      placeholder="e.g., December 14, 2025"
                    />
                  </div>

                  <div>
                    <Label htmlFor="introduction">
                      Introduction <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="introduction"
                      value={formData.introduction}
                      onChange={(e) => handleChange("introduction", e.target.value)}
                      placeholder="Enter introduction text"
                      rows={4}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Sections Summary */}
              <div>
                <h2 className="text-gray-900 mb-6">Content Sections</h2>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-600 shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <h3 className="text-blue-900 mb-2">Section Management</h3>
                      <p className="text-blue-800 text-sm mb-3">
                        Your Terms and Conditions currently has {formData.sections.length} sections with detailed legal information.
                      </p>
                      <p className="text-blue-700 text-sm">
                        To edit individual sections, please use the full terms editor or contact your development team for assistance with section-level modifications.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sections Preview */}
                <div className="mt-4 bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-3">Section Titles:</p>
                  <div className="flex flex-wrap gap-2">
                    {formData.sections.map((section) => (
                      <span
                        key={section.id}
                        className="inline-flex items-center px-3 py-1 rounded-lg bg-white border border-gray-200 text-sm text-gray-700"
                      >
                        {section.title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Statements */}
              <div>
                <h2 className="text-gray-900 mb-6">Footer Content</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="acceptanceStatement">
                      Acceptance Statement <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="acceptanceStatement"
                      value={formData.acceptanceStatement}
                      onChange={(e) => handleChange("acceptanceStatement", e.target.value)}
                      placeholder="Enter acceptance statement"
                      rows={3}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="closingNote">Closing Note</Label>
                    <Textarea
                      id="closingNote"
                      value={formData.closingNote}
                      onChange={(e) => handleChange("closingNote", e.target.value)}
                      placeholder="Enter closing note"
                      rows={2}
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  className="bg-[#103021] hover:bg-[#1a4a32] text-white"
                >
                  Save Changes
                </Button>
                <Button type="button" variant="outline" onClick={onBack}>
                  Cancel
                </Button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
