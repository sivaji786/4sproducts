import { Header } from "./Header";
import { Button } from "./ui/button";
import { ArrowLeft, FileText, Edit } from "lucide-react";
import { mockTermsAndConditions } from "../data/mockData";
import { TermsContent } from "./common/TermsContent";

interface ViewAdminTermsPageProps {
  onBack: () => void;
  onEdit: () => void;
  onLogout: () => void;
  onViewPublicSite: () => void;
}

export function ViewAdminTermsPage({ onBack, onEdit, onLogout }: ViewAdminTermsPageProps) {
  const terms = mockTermsAndConditions;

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
              Back to Terms Management
            </Button>
            <Button
              onClick={onEdit}
              className="bg-[#103021] hover:bg-[#1a4a32] text-white gap-2"
            >
              <Edit className="w-4 h-4" />
              Edit Terms
            </Button>
          </div>

          {/* Terms Preview Card */}
          <div className="bg-white rounded-lg shadow border border-gray-200">
            <div className="p-6 sm:p-8 border-b border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-gradient-to-br from-red-600 to-orange-600 p-2 rounded-lg">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <h1 className="text-gray-900">Terms and Conditions</h1>
                  </div>
                  <p className="text-gray-600">Last Updated: {terms.lastUpdated}</p>
                </div>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  Published
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 md:p-10 space-y-8">
              {/* Introduction */}
              <section>
                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-6 mb-6">
                  <p className="text-gray-800 leading-relaxed">
                    {terms.introduction}
                  </p>
                </div>
              </section>

              {/* All Sections */}
              <TermsContent sections={terms.sections} />

              {/* Acceptance Statement */}
              <section className="border-t border-gray-200 pt-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-800 leading-relaxed">
                    <strong>{terms.acceptanceStatement}</strong>
                  </p>
                  <p className="text-gray-600 text-sm mt-3">
                    {terms.closingNote}
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
