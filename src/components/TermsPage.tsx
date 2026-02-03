import { Header } from "./Header";
import { Footer } from "./Footer";
import { Button } from "./ui/button";
import { ArrowLeft, FileText } from "lucide-react";
import { mockTermsAndConditions } from "../data/mockData";
import { TermsContent } from "./common/TermsContent";

interface TermsPageProps {
  onBack: () => void;
  onLoginClick?: () => void;
  onUserLoginClick?: () => void;
  currentUser?: any;
  onUserLogout?: () => void;
  onCartClick?: () => void;
  onAboutClick?: () => void;
  onPrivacyClick?: () => void;
  onDeliveryClick?: () => void;
  onTermsClick?: () => void;
  onDisclaimerClick?: () => void;
}

export function TermsPage({
  onBack,
  onLoginClick,
  onUserLoginClick,
  currentUser,
  onUserLogout,
  onCartClick,
  onAboutClick,
  onPrivacyClick,
  onDeliveryClick,
  onTermsClick,
  onDisclaimerClick
}: TermsPageProps) {
  const terms = mockTermsAndConditions;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header
        onLoginClick={onLoginClick}
        onUserLoginClick={onUserLoginClick}
        currentUser={currentUser}
        onUserLogout={onUserLogout}
        onCartClick={onCartClick}
        onAboutClick={onAboutClick}
      />

      <main className="flex-1">
        <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {/* Header with Back Button */}
          <div className="mb-8">
            <Button
              onClick={onBack}
              variant="outline"
              className="gap-2 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>

            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-red-600 to-orange-600 p-3 rounded-xl">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-gray-900">Terms and Conditions</h1>
            </div>
            <p className="text-gray-600">Last Updated: {terms.lastUpdated}</p>
          </div>

          {/* Terms Content */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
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

      <Footer onTermsClick={onTermsClick} onAboutClick={onAboutClick} onPrivacyClick={onPrivacyClick} onDeliveryClick={onDeliveryClick} onDisclaimerClick={onDisclaimerClick} />
    </div>
  );
}