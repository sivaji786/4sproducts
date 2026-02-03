import logo from "../assets/LOGO.png";
import { Mail, Globe } from "lucide-react";

interface FooterProps {
    onTermsClick?: () => void;
    onAboutClick?: () => void;
    onPrivacyClick?: () => void;
    onDeliveryClick?: () => void;
    onDisclaimerClick?: () => void;
}

export function Footer({ onTermsClick, onAboutClick, onPrivacyClick, onDeliveryClick, onDisclaimerClick }: FooterProps) {
    return (
        <footer className="bg-[#103021] text-white">
            <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6 py-12 sm:py-16">
                <div className="grid gap-8 sm:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Company Info */}
                    <div className="lg:col-span-2">
                        <button
                            onClick={() => window.location.hash = ""}
                            className="hover:opacity-80 transition-opacity focus:outline-none mb-4"
                            aria-label="Return to home"
                        >
                            <img src={logo} alt="Star Trading 4S Foods Logo" className="h-16 sm:h-20 md:h-24 w-auto" />
                        </button>
                        <p className="text-slate-400 mb-6 text-base sm:text-lg leading-relaxed max-w-md">
                            Star Trading 4s foods pvt ltd, is a professionally managed company specializing in distribution, sales, brand promotion and Channel management of food products with a PAN India network and International Markets.
                        </p>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white text-base sm:text-lg mb-4 sm:mb-6">Contact Us</h4>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="bg-red-600/20 p-2 rounded-lg">
                                    <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-red-400" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-xs sm:text-sm">Email</p>
                                    <p className="text-white text-sm sm:text-base break-all">startrading4sfoods@gmail.com</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="bg-red-600/20 p-2 rounded-lg">
                                    <Globe className="h-4 w-4 sm:h-5 sm:w-5 text-red-400" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-xs sm:text-sm">Website</p>
                                    <p className="text-white text-sm sm:text-base break-all">www.startrading4sfoods.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quality Standards */}
                    <div>
                        <h4 className="text-white text-base sm:text-lg mb-4 sm:mb-6">Our Standards</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-red-500 mt-2 shrink-0"></div>
                                <span className="text-slate-300 text-sm sm:text-base">ISO Quality Standards</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-red-500 mt-2 shrink-0"></div>
                                <span className="text-slate-300 text-sm sm:text-base">Premium Grade Ingredients</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="h-1.5 w-1.5 rounded-full bg-red-500 mt-2 shrink-0"></div>
                                <span className="text-slate-300 text-sm sm:text-base">Enhanced Nutritional Value</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-8 sm:mt-12 pt-6 sm:pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                            <p className="text-slate-400 text-xs sm:text-sm text-center md:text-left">
                                © 2025 Star Trading 4S Foods Pvt Ltd. All rights reserved.
                            </p>
                            {onTermsClick && (
                                <>
                                    <span className="hidden sm:inline text-slate-600">•</span>
                                    <button
                                        onClick={onTermsClick}
                                        className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors underline underline-offset-4"
                                    >
                                        Terms & Conditions
                                    </button>
                                </>
                            )}
                            {onAboutClick && (
                                <>
                                    <span className="hidden sm:inline text-slate-600">•</span>
                                    <button
                                        onClick={onAboutClick}
                                        className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors underline underline-offset-4"
                                    >
                                        About Us
                                    </button>
                                </>
                            )}
                            {onPrivacyClick && (
                                <>
                                    <span className="hidden sm:inline text-slate-600">•</span>
                                    <button
                                        onClick={onPrivacyClick}
                                        className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors underline underline-offset-4"
                                    >
                                        Privacy Policy
                                    </button>
                                </>
                            )}
                            {onDeliveryClick && (
                                <>
                                    <span className="hidden sm:inline text-slate-600">•</span>
                                    <button
                                        onClick={onDeliveryClick}
                                        className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors underline underline-offset-4"
                                    >
                                        Delivery & Shipping
                                    </button>
                                </>
                            )}
                            {onDisclaimerClick && (
                                <>
                                    <span className="hidden sm:inline text-slate-600">•</span>
                                    <button
                                        onClick={onDisclaimerClick}
                                        className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors underline underline-offset-4"
                                    >
                                        Disclaimer
                                    </button>
                                </>
                            )}
                        </div>
                        <p className="text-slate-500 text-xs sm:text-sm">
                            Crafting nutrition with tradition
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
