import { useState } from "react";
import {
    MapPin,
    Mail,
    Phone,
    Globe,
    ShieldCheck,
    Save,
    Loader2,
} from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

export function AdminSettings() {
    const [isSaving, setIsSaving] = useState(false);

    // Mock settings state for now - could be fetched from PageModel
    const [settings, setSettings] = useState({
        siteName: "Product Listing App",
        supportEmail: "support@example.com",
        contactPhone: "+91 98765 43210",
        address: "123, Food Street, Gourmet City, 560001",
        googleAnalyticsId: "UA-1234567-8",
        currency: "INR",
        taxPercentage: 18,
        socialLinks: [
            { platform: "Facebook", url: "https://facebook.com/example" },
            { platform: "Instagram", url: "https://instagram.com/example" }
        ]
    });

    const handleSave = async () => {
        setIsSaving(true);
        // Simulate API call to update site-settings page
        setTimeout(() => {
            setIsSaving(false);
            toast.success("Settings saved successfully");
        }, 1000);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* General Settings */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-200 bg-gray-50/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#103021] flex items-center justify-center text-white">
                            <Globe className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">General Settings</h2>
                            <p className="text-sm text-gray-500">Global configuration for your storefront.</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">Store Name</label>
                            <input
                                type="text"
                                value={settings.siteName}
                                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103021] focus:border-transparent transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">Preferred Currency</label>
                            <select
                                value={settings.currency}
                                onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103021] focus:border-transparent"
                            >
                                <option value="INR">Indian Rupee (₹)</option>
                                <option value="USD">US Dollar ($)</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-200 bg-gray-50/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                            <Phone className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Contact Information</h2>
                            <p className="text-sm text-gray-500">Used for customer communication and invoices.</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">Support Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="email"
                                    value={settings.supportEmail}
                                    onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103021] focus:border-transparent"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700">Contact Phone</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    value={settings.contactPhone}
                                    onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103021] focus:border-transparent"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Physical Address</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                            <textarea
                                value={settings.address}
                                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103021] focus:border-transparent min-h-[80px]"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* SEO & Analytics */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-200 bg-gray-50/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center text-white">
                            <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">SEO & Analytics</h2>
                            <p className="text-sm text-gray-500">Optimize visibility and track performance.</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Google Analytics Tracking ID</label>
                        <input
                            type="text"
                            value={settings.googleAnalyticsId}
                            onChange={(e) => setSettings({ ...settings, googleAnalyticsId: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103021] focus:border-transparent"
                            placeholder="UA-XXXXXXX-X"
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-end pt-4 pb-12">
                <Button
                    className="bg-[#103021] hover:bg-[#1a4a32] text-white px-8 py-6 rounded-xl font-bold shadow-lg flex items-center gap-2"
                    onClick={handleSave}
                    disabled={isSaving}
                >
                    {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                    Save All Changes
                </Button>
            </div>
        </div>
    );
}
