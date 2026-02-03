import { ArrowLeft, ShieldCheck, Lock, Eye, FileText, Database, UserCheck, Cookie, AlertCircle, Scale } from "lucide-react";
import { Button } from "./ui/button";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface PrivacyPolicyPageProps {
    onBack: () => void;
    onLoginClick?: () => void;
    onUserLoginClick?: () => void;
    currentUser?: any;
    onUserLogout?: () => void;
    onCartClick?: () => void;
    onAboutClick?: () => void;
    onTermsClick?: () => void;
    onDeliveryClick?: () => void;
    onDisclaimerClick?: () => void;
}

export function PrivacyPolicyPage({
    onBack,
    onLoginClick,
    onUserLoginClick,
    currentUser,
    onUserLogout,
    onCartClick,
    onAboutClick,
    onTermsClick,
    onDeliveryClick,
    onDisclaimerClick
}: PrivacyPolicyPageProps) {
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
                            <h1 className="text-3xl sm:text-4xl font-black text-[#103021]">Privacy Policy</h1>
                        </div>
                        <p className="text-slate-500 max-w-2xl">
                            Star Trading 4s Foods Pvt Ltd is committed to protecting your personal data and respecting your privacy.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-10">
                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <FileText className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">Overview & Intellectual Property</h2>
                                </div>
                                <div className="prose prose-slate max-w-none text-slate-600">
                                    <p>
                                        All content on our website, including logos, trademarks, images, and text, is owned by Star Trading 4s Foods Pvt Ltd or licensed partners. Unauthorized use, reproduction, or distribution of our content is prohibited. We respect intellectual property rights and expect the same from our customers.
                                    </p>
                                    <p>
                                        Star Trading 4s foods Pvt Ltd engaged in trading, marketing and distribution of food products across India (“Company”, “we”, “us”, or “our”), collects, uses, shares, stores and protects personal data.
                                    </p>
                                    <p>
                                        This Policy applies to Website and digital platform users, Customers and consumers, agents, stockists and distributors. Vendors, logistics partners and service providers. Business representatives and authorized signatories.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <Database className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">Category of Data Collected</h2>
                                </div>
                                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                    <ul className="space-y-4 text-slate-600">
                                        <li className="flex gap-3">
                                            <span className="font-bold text-[#103021] min-w-[150px]">Personal & Contact:</span>
                                            <span>Name, Mobile number, Email address and residential or business address.</span>
                                        </li>
                                        <li className="flex gap-3">
                                            <span className="font-bold text-[#103021] min-w-[150px]">Business & Statutory:</span>
                                            <span>GSTIN, PAN, FSSAI license details and authorized signatory details.</span>
                                        </li>
                                        <li className="flex gap-3">
                                            <span className="font-bold text-[#103021] min-w-[150px]">Transactional:</span>
                                            <span>Purchase orders, invoices, delivery records and payment references (no storage of card/bank credentials).</span>
                                        </li>
                                        <li className="flex gap-3">
                                            <span className="font-bold text-[#103021] min-w-[150px]">Digital & Technical:</span>
                                            <span>IP address, browser/device details and website interaction data, cookies.</span>
                                        </li>
                                    </ul>
                                    <div className="mt-6 p-4 bg-orange-50 border border-orange-100 rounded-xl flex gap-3 text-orange-800 text-sm">
                                        <AlertCircle className="w-5 h-5 shrink-0" />
                                        <p><strong>Sensitive Personal Data:</strong> We do not intentionally collect sensitive personal data such as financial passwords, biometric data or health data.</p>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <Eye className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">Purpose of Data Processing</h2>
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {[
                                        "Order processing, billing and delivery of food products",
                                        "Agent/distributor onboarding and management",
                                        "GST invoicing, statutory filings, audits and compliance",
                                        "Product recalls and food safety communications",
                                        "Customer grievance redressal and support",
                                        "Business analytics and operational improvement",
                                        "Legal, regulatory and contractual obligations"
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-3 p-3 bg-white border border-slate-100 rounded-xl items-center text-sm text-slate-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <UserCheck className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">Lawful Basis & Data Sharing</h2>
                                </div>
                                <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
                                    <p>
                                        <strong>Lawful basis:</strong> Consent of the data principal, performance of a contract, compliance with legal obligations, and legitimate business interests.
                                    </p>
                                    <p>
                                        <strong>Data Sharing:</strong> We may disclose data on a need-to-know basis with food manufacturers, logistics partners, agents/distributors, and IT/accounting service providers. All third parties are bound by confidentiality and data protection obligations.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-3 mb-4">
                                    <Scale className="w-5 h-5 text-emerald-600" />
                                    <h2 className="text-xl font-bold text-[#103021]">Limitation of Liability & Disputes</h2>
                                </div>
                                <div className="bg-[#103021] text-white/90 rounded-2xl p-6 sm:p-8">
                                    <p className="mb-4">
                                        Our liability is limited to the purchase price of the product. We are not liable for indirect, incidental, or consequential damages. We recommend storage and usage instructions for optimal results.
                                    </p>
                                    <p>
                                        All disputes will first be addressed through direct communication and negotiation. If unresolved, disputes will be subject to arbitration as per Indian laws. The jurisdiction for legal matters is the courts in our registered business location.
                                    </p>
                                </div>
                            </section>
                        </div>

                        {/* Sidebar / Quick Info */}
                        <div className="space-y-6">
                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                <div className="flex items-center gap-2 mb-4 text-[#103021]">
                                    <Lock className="w-5 h-5" />
                                    <h3 className="font-bold underline underline-offset-4 decoration-emerald-500">Data Security</h3>
                                </div>
                                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                    We adopt reasonable security practices including access controls, authentication, and encryption where applicable.
                                </p>
                                <div className="text-xs text-slate-400 border-t border-slate-200 pt-4">
                                    Data is retained only as long as necessary for business purposes or as mandated by laws (GST, FSSAI, etc).
                                </div>
                            </div>

                            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
                                <div className="flex items-center gap-2 mb-4 text-[#103021]">
                                    <Cookie className="w-5 h-5" />
                                    <h3 className="font-bold">Cookie Notice</h3>
                                </div>
                                <p className="text-sm text-[#103021]/70 leading-relaxed">
                                    Our website uses cookies for session management, analytics, and user experience enhancement. You may disable cookies through your browser settings.
                                </p>
                            </div>

                            <div className="p-6">
                                <h3 className="font-bold text-[#103021] mb-4">Your Rights</h3>
                                <ul className="space-y-3 text-sm text-slate-600">
                                    <li className="flex items-center gap-2">
                                        <div className="w-1 h-1 rounded-full bg-emerald-500" />
                                        Access personal data
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-1 h-1 rounded-full bg-emerald-500" />
                                        Request correction
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-1 h-1 rounded-full bg-emerald-500" />
                                        Withdraw consent
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-1 h-1 rounded-full bg-emerald-500" />
                                        Request erasure
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer
                onAboutClick={onAboutClick}
                onTermsClick={onTermsClick}
                onPrivacyClick={() => { }} // or onPrivacyClick if passed
                onDeliveryClick={onDeliveryClick}
                onDisclaimerClick={onDisclaimerClick}
            />
        </div>
    );
}
