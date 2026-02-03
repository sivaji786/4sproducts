import { Header } from "./Header";
import { Footer } from "./Footer";
import { Button } from "./ui/button";
import { ArrowLeft, Info, Mail, Globe } from "lucide-react";

interface AboutUsPageProps {
    onBack: () => void;
    onLoginClick?: () => void;
    onUserLoginClick?: () => void;
    currentUser?: any;
    onUserLogout?: () => void;
    onCartClick?: () => void;
    onTermsClick?: () => void;
    onPrivacyClick?: () => void;
    onDeliveryClick?: () => void;
    onDisclaimerClick?: () => void;
}

export function AboutUsPage({
    onBack,
    onLoginClick,
    onUserLoginClick,
    currentUser,
    onUserLogout,
    onCartClick,
    onTermsClick,
    onPrivacyClick,
    onDeliveryClick,
    onDisclaimerClick
}: AboutUsPageProps) {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Header
                onLoginClick={onLoginClick}
                onUserLoginClick={onUserLoginClick}
                currentUser={currentUser}
                onUserLogout={onUserLogout}
                onCartClick={onCartClick}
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
                            <div className="bg-gradient-to-br from-[#103021] to-emerald-800 p-3 rounded-xl">
                                <Info className="w-6 h-6 text-[#ffd600]" />
                            </div>
                            <h1 className="text-3xl font-bold text-[#103021]">About Us</h1>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-8">
                            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 sm:p-10">
                                <div className="prose prose-slate max-w-none">
                                    <div className="bg-emerald-50/50 border-l-4 border-emerald-600 p-6 mb-8 rounded-r-xl">
                                        <p className="text-lg text-slate-700 leading-relaxed font-medium">
                                            Star Trading 4s foods pvt ltd is engaged in trading, marketing and distribution of food products manufactured by third parties or contract manufacturers under applicable FSSAI licenses.
                                        </p>
                                    </div>

                                    <div className="space-y-6 text-slate-600 leading-relaxed">
                                        <p>
                                            The Company does not manufacture food products unless expressly stated. The Company is a professionally managed company specializing in distribution, sales, brand promotion and Channel management of food products with a PAN India network and International Markets.
                                        </p>
                                        <p>
                                            We connect instant Foods and ready mixes to spices, bakery ingredients, Organic products, Cereals and FMCG staple with retailers, wholesalers, super markets and direct consumers across India and International Markets.
                                        </p>
                                        <p>
                                            Our focus is to promote high-quality, hygienically processed convenience foods for today's fast-paced life style.
                                        </p>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Contact Sidebar */}
                        <div className="space-y-6">
                            <div className="bg-[#103021] rounded-2xl p-8 text-white shadow-xl">
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                    <Mail className="w-5 h-5 text-[#ffd600]" />
                                    Contact Information
                                </h3>

                                <div className="space-y-6">
                                    <div>
                                        <p className="text-emerald-300 text-xs uppercase tracking-wider font-bold mb-1">Company Name</p>
                                        <p className="text-lg font-semibold">Star Trading 4s Foods Pvt Ltd</p>
                                    </div>

                                    <div>
                                        <p className="text-emerald-300 text-xs uppercase tracking-wider font-bold mb-1">Email Address</p>
                                        <a href="mailto:contact@startrading4sfoods.com" className="text-lg hover:text-[#ffd600] transition-colors break-all">
                                            contact@startrading4sfoods.com
                                        </a>
                                    </div>

                                    <div>
                                        <p className="text-emerald-300 text-xs uppercase tracking-wider font-bold mb-1">Official Website</p>
                                        <a href="https://www.startrading4sfoods.com" target="_blank" rel="noopener noreferrer" className="text-lg hover:text-[#ffd600] transition-colors flex items-center gap-2">
                                            <Globe className="w-4 h-4" />
                                            www.startrading4sfoods.com
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-8">
                                <h4 className="text-[#103021] font-bold mb-4">Quality Assurance</h4>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Every product we distribute undergoes rigorous quality checks to ensure it meets our high standards for hygiene and nutritional value.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer onTermsClick={onTermsClick} onPrivacyClick={onPrivacyClick} onAboutClick={() => { }} onDeliveryClick={onDeliveryClick} onDisclaimerClick={onDisclaimerClick} />
        </div>
    );
}
