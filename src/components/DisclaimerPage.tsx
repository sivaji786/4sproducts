import { ArrowLeft, ShieldCheck, FileText, AlertCircle, Scale, Info, Heart, ExternalLink, Lock, RefreshCw, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface DisclaimerPageProps {
    onBack: () => void;
    onLoginClick?: () => void;
    onUserLoginClick?: () => void;
    currentUser?: any;
    onUserLogout?: () => void;
    onCartClick?: () => void;
    onAboutClick?: () => void;
    onTermsClick?: () => void;
    onPrivacyClick?: () => void;
    onDeliveryClick?: () => void;
    onDisclaimerClick?: () => void;
}

export function DisclaimerPage({
    onBack,
    onLoginClick,
    onUserLoginClick,
    currentUser,
    onUserLogout,
    onCartClick,
    onAboutClick,
    onTermsClick,
    onPrivacyClick,
    onDeliveryClick,
    onDisclaimerClick
}: DisclaimerPageProps) {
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

                        <div className="flex items-center gap-4 mb-4">
                            <div className="bg-emerald-100 p-3 rounded-2xl">
                                <ShieldCheck className="w-8 h-8 text-[#103021]" />
                            </div>
                            <h1 className="text-3xl sm:text-4xl font-black text-[#103021]">Disclaimer</h1>
                        </div>
                        <p className="text-slate-500 max-w-2xl">
                            Please read this disclaimer carefully before using our website.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-10">
                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <Info className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">1. General Information Disclaimer</h2>
                                </div>
                                <div className="prose prose-slate max-w-none text-slate-600">
                                    <p>
                                        The information provided on this website is for general business and informational purpose only. While we endeavor to keep the information accurate and up to date, <strong>Star Trading 4s Foods Pvt. Ltd</strong> makes no representations or warranties of any kind, express or implied about the completeness, accuracy, reliability, suitability or availability of the information, products, services or related graphics contained on the website.
                                    </p>
                                    <p>
                                        Any reliance you place on such information is strictly at your own risk.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <FileText className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">2. Food Product Disclaimer</h2>
                                </div>
                                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                                    <p className="text-slate-600">
                                        All food products marketed or sold by the Company are manufactured by third-party manufacturers holding valid FSSAI licences unless expressly stated otherwise.
                                    </p>
                                    <p className="text-slate-600">
                                        Product details such as ingredients, nutritional values, shelf life, storage conditions, and allergen information are provided as per declarations made by manufacturers and as required under FSSAI regulations. Actual product appearance, packaging, or taste may vary between batches.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <Heart className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">3. Health & Dietary Disclaimer</h2>
                                </div>
                                <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
                                    <p>
                                        Information on this website is not intended as medical or dietary advice. Consumers with allergies, medical conditions, or dietary restrictions should always read the product label carefully before consumption.
                                    </p>
                                    <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl flex gap-3 text-orange-800 text-sm">
                                        <AlertCircle className="w-5 h-5 shrink-0" />
                                        <p>
                                            We are not liable for allergic reactions due to undisclosed sensitivities. The Company shall not be responsible for adverse effects arising from misuse, overconsumption, or failure to follow storage or preparation instructions.
                                        </p>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <Scale className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">4. Limitation of Liability</h2>
                                </div>
                                <div className="bg-[#103021] text-white/90 rounded-2xl p-6 sm:p-8">
                                    <p className="mb-4">
                                        In no event shall <strong>Star Trading 4s Foods Pvt. Ltd</strong> be liable for any loss or damage including, without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising out of or in connection with the use of this website or the products sold.
                                    </p>
                                    <p>
                                        Liability, if any, shall be limited to the invoice value of the specific product supplied.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <ExternalLink className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">5. External Links Disclaimer</h2>
                                </div>
                                <div className="prose prose-slate max-w-none text-slate-600">
                                    <p>
                                        This website may contain links to third-party websites for convenience or reference. <strong>Star Trading 4s Foods Pvt. Ltd</strong> has no control over the nature, content, and availability of those sites and does not endorse or assume responsibility for them.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <Lock className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">6. Intellectual Property Disclaimer</h2>
                                </div>
                                <div className="prose prose-slate max-w-none text-slate-600">
                                    <p>
                                        All content on this website including text, logos, trademarks, images, packaging designs, and product names are the intellectual property of <strong>Star Trading 4s Foods Pvt. Ltd</strong> or its licensors. Unauthorized use, reproduction, or distribution is prohibited.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <RefreshCw className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">7. Changes to Disclaimer</h2>
                                </div>
                                <div className="prose prose-slate max-w-none text-slate-600">
                                    <p>
                                        The Company reserves the right to modify this Disclaimer at any time without prior notice. Changes shall be effective immediately upon posting on the website.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <Scale className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">8. Governing Law & Jurisdiction</h2>
                                </div>
                                <div className="prose prose-slate max-w-none text-slate-600">
                                    <p>
                                        This Disclaimer shall be governed by and construed in accordance with the laws of India. Court at registered office of the Company shall have exclusive jurisdiction.
                                    </p>
                                </div>
                            </section>
                        </div>

                        {/* Sidebar / Contact Info */}
                        <div className="space-y-6">
                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                <div className="flex items-center gap-2 mb-4 text-[#103021]">
                                    <MapPin className="w-5 h-5" />
                                    <h3 className="font-bold underline underline-offset-4 decoration-emerald-500">Contact Information</h3>
                                </div>
                                <div className="text-sm text-slate-600 space-y-4">
                                    <p>For any queries relating to this Disclaimer:</p>
                                    <div className="font-bold text-[#103021]">
                                        Star Trading 4s Foods Pvt. Ltd
                                    </div>
                                    <address className="not-italic">
                                        56, Plot No.44, Sector 11,<br />
                                        CBD Belapur, Navi Mumbai - 400614
                                    </address>
                                    <p>
                                        Email: <a href="mailto:contact@startrading4sfoods.com" className="text-emerald-700 hover:underline">contact@startrading4sfoods.com</a>
                                    </p>
                                </div>
                                <div className="mt-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-xs text-[#103021]/70">
                                    By using this website, you acknowledge that you have read, understood, and agreed to this Disclaimer.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer
                onAboutClick={onAboutClick}
                onTermsClick={onTermsClick}
                onPrivacyClick={onPrivacyClick}
                onDeliveryClick={onDeliveryClick}
                onDisclaimerClick={onDisclaimerClick}
            />
        </div>
    );
}
