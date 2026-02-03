import { ArrowLeft, Truck, PackageCheck, RefreshCw, HelpCircle, Mail, Globe, MapPin, Clock, CreditCard } from "lucide-react";
import { Button } from "./ui/button";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface DeliveryShippingPageProps {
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

export function DeliveryShippingPage({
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
}: DeliveryShippingPageProps) {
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

                        <div className="flex items-center gap-4 mb-4">
                            <div className="bg-blue-100 p-3 rounded-2xl">
                                <Truck className="w-8 h-8 text-[#103021]" />
                            </div>
                            <h1 className="text-3xl sm:text-4xl font-black text-[#103021]">Delivery & Shipping</h1>
                        </div>
                        <p className="text-slate-500 max-w-2xl">
                            Understand our shipping processes, delivery timelines, and return policies.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-10">
                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <PackageCheck className="w-5 h-5 text-blue-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">Delivery and Shipping</h2>
                                </div>
                                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4 text-slate-600">
                                    <p>
                                        We deliver across India and select international markets. Delivery timelines will be communicated at the time of order confirmation.
                                    </p>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                            <div>
                                                <p className="font-bold text-[#103021] text-sm">Target Areas</p>
                                                <p className="text-xs">Pan-India & International</p>
                                            </div>
                                        </div>
                                        <div className="bg-white p-4 rounded-xl border border-slate-100 flex items-start gap-3">
                                            <CreditCard className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                            <div>
                                                <p className="font-bold text-[#103021] text-sm">Shipping Charges</p>
                                                <p className="text-xs">Based on location & order size</p>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-sm">
                                        Risk of loss and title pass to the buyer upon delivery. Delivery delays due to force majeure or unforeseen circumstances are not our liability. Customers must inspect products upon delivery and report damages immediately.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <RefreshCw className="w-5 h-5 text-blue-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">Returns and Refunds</h2>
                                </div>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="bg-orange-50/50 p-6 rounded-2xl border border-orange-100">
                                        <h3 className="font-bold text-[#103021] mb-3 flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                                            Return Policy
                                        </h3>
                                        <ul className="text-sm text-slate-600 space-y-2">
                                            <li>• Returns accepted only for damaged, defective, or incorrect products.</li>
                                            <li>• Claims must be raised within 24 hours of delivery.</li>
                                            <li>• Photographic evidence is required for all claims.</li>
                                            <li>• Products must be in original packaging with seals intact.</li>
                                        </ul>
                                    </div>
                                    <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100">
                                        <h3 className="font-bold text-[#103021] mb-3 flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                            Refund Policy
                                        </h3>
                                        <ul className="text-sm text-slate-600 space-y-2">
                                            <li>• Refunds processed after inspection and approval.</li>
                                            <li>• Timeline: 7-14 business days from approval.</li>
                                            <li>• Issued through original payment method.</li>
                                            <li>• Shipping charges are non-refundable (unless error is ours).</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>

                            <section className="bg-[#103021] text-white/90 rounded-2xl p-6 sm:p-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <Clock className="w-5 h-5 text-[#ffd600]" />
                                    <h2 className="text-xl font-bold text-white">Agreement</h2>
                                </div>
                                <p className="text-sm leading-relaxed mb-4">
                                    By accessing our website or purchasing our products, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
                                </p>
                                <p className="font-bold">
                                    Thank you for choosing Star Trading 4S Foods Pvt Ltd. We are committed to providing you with high-quality food products and excellent service.
                                </p>
                            </section>
                        </div>

                        {/* Sidebar / Contact Info */}
                        <div className="space-y-6">
                            <div className="bg-[#103021] rounded-2xl p-6 text-white shadow-xl">
                                <div className="flex items-center gap-2 mb-6">
                                    <HelpCircle className="w-5 h-5 text-[#ffd600]" />
                                    <h3 className="font-bold">Need Assistance?</h3>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                                        <div>
                                            <p className="text-[10px] uppercase text-emerald-400 font-bold mb-1 tracking-wider">Email Us</p>
                                            <a href="mailto:contact@startrading4sfoods.com" className="text-sm hover:text-[#ffd600] transition-colors break-all">
                                                contact@startrading4sfoods.com
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Globe className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                                        <div>
                                            <p className="text-[10px] uppercase text-emerald-400 font-bold mb-1 tracking-wider">Visit Website</p>
                                            <a href="https://www.startrading4sfoods.com" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-[#ffd600] transition-colors">
                                                www.startrading4sfoods.com
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-white/10">
                                    <p className="text-xs text-slate-400 leading-relaxed italic">
                                        Our team is available during business hours to assist with inquiries, orders, and support.
                                    </p>
                                </div>
                            </div>

                            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <h4 className="font-bold text-[#103021] mb-2 text-sm">Inspection Tip</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Always inspect your package for external damage before signing the delivery receipt. Note any issues on the receipt.
                                </p>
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
