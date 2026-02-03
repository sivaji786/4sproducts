import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { User, MapPin, Phone, Mail, LayoutDashboard, FileText, Users, ArrowRight } from "lucide-react";
import customerService, { Customer } from "../services/customer.service";
import { toast } from "sonner";

interface CustomerProfileProps {
    user: {
        id: string;
        email: string;
        firstName: string;
        lastName: string;
    };
}

export function CustomerProfile({ user }: CustomerProfileProps) {
    const [profile, setProfile] = useState<Customer | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [passwords, setPasswords] = useState({
        newPassword: "",
        confirmPassword: ""
    });

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        street: "",
        city: "",
        state: "",
        pincode: "",
        country: "India",
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            setIsLoading(true);
            const data = await customerService.getProfile(parseInt(user.id));
            setProfile(data);
            setFormData({
                firstName: data.first_name,
                lastName: data.last_name,
                phone: data.phone || "",
                street: data.street || "",
                city: data.city || "",
                state: data.state || "",
                pincode: data.pincode || "",
                country: data.country || "India",
            });
            // Reset passwords on load
            setPasswords({ newPassword: "", confirmPassword: "" });
        } catch (error: any) {
            toast.error("Failed to load profile");
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async () => {
        // Validate passwords if provided
        if (passwords.newPassword) {
            if (passwords.newPassword.length < 6) {
                toast.error("Password must be at least 6 characters");
                return;
            }
            if (passwords.newPassword !== passwords.confirmPassword) {
                toast.error("Passwords do not match");
                return;
            }
        }

        setIsSaving(true);
        try {
            const dataToUpdate: any = { ...formData };
            if (passwords.newPassword) {
                dataToUpdate.password = passwords.newPassword;
            }

            await customerService.updateProfile(parseInt(user.id), dataToUpdate);
            toast.success("Profile updated successfully!");

            setIsEditing(false);
            loadProfile();
        } catch (error: any) {
            toast.error("Failed to update profile");
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = () => {
        if (profile) {
            setFormData({
                firstName: profile.first_name,
                lastName: profile.last_name,
                phone: profile.phone || "",
                street: profile.street || "",
                city: profile.city || "",
                state: profile.state || "",
                pincode: profile.pincode || "",
                country: profile.country || "India",
            });
            setPasswords({ newPassword: "", confirmPassword: "" });
        }
        setIsEditing(false);
    };

    if (isLoading) {
        return <div className="text-center py-12 text-gray-500">Loading profile...</div>;
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Professional Hero Section */}
            <div className="relative bg-[#103021] bg-gradient-to-br from-[#103021] via-[#153f2c] to-[#1a4d35] rounded-[2.5rem] shadow-2xl overflow-hidden border border-emerald-900/20">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full -ml-24 -mb-24 blur-3xl"></div>

                <div className="relative px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-8 z-10">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20 shadow-inner group">
                            <div className="w-20 h-20 bg-gradient-to-br from-[#ffd600] to-[#ffb700] rounded-2xl flex items-center justify-center text-[#103021] text-3xl font-black shadow-lg group-hover:scale-105 transition-transform">
                                {formData.firstName[0]}{formData.lastName[0]}
                            </div>
                        </div>
                        <div className="text-center md:text-left">
                            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none">
                                {formData.firstName} {formData.lastName}
                            </h2>
                            <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mt-3">
                                <span className="px-3 py-1 bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 rounded-full text-[10px] font-black uppercase tracking-widest text-emerald-300">
                                    Active Customer
                                </span>
                                <span className="flex items-center gap-2 text-white/70 text-sm font-bold">
                                    <Mail className="w-4 h-4" />
                                    {user.email}
                                </span>
                            </div>
                        </div>
                    </div>
                    {!isEditing && (
                        <Button
                            onClick={() => setIsEditing(true)}
                            className="bg-white hover:bg-emerald-50 text-[#103021] rounded-2xl h-14 px-10 font-black text-xs uppercase tracking-widest shadow-xl transition-all hover:scale-105 active:scale-95"
                        >
                            Edit Profile
                        </Button>
                    )}
                </div>
            </div>

            {/* Navigation Hub */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                    { title: "Dashboard", desc: "View activity", icon: LayoutDashboard, color: "emerald", hash: "portal/dashboard", classes: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600" },
                    { title: "My Orders", desc: "Track purchases", icon: FileText, color: "blue", hash: "portal/orders", classes: "bg-blue-50 text-blue-600 group-hover:bg-blue-600" },
                    { title: "Clients", desc: "Manage cards", icon: Users, color: "orange", hash: "portal/clients", classes: "bg-orange-50 text-orange-600 group-hover:bg-orange-600" }
                ].map((item) => (
                    <Card
                        key={item.title}
                        className="rounded-3xl hover:border-emerald-500 transition-all cursor-pointer group hover:shadow-lg border-slate-100"
                        onClick={() => window.location.hash = item.hash}
                    >
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center group-hover:text-white transition-all ${item.classes}`}>
                                <item.icon className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-black text-slate-800 group-hover:text-[#103021] transition-colors">{item.title}</h3>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{item.desc}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Personal & Security */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Account Overview */}
                    <Card className="rounded-[2.5rem] border-slate-100 shadow-sm overflow-hidden">
                        <CardHeader className="p-8 border-b border-slate-50 bg-slate-50/30">
                            <div className="flex items-center gap-4 text-[#103021]">
                                <div className="p-2 bg-emerald-100 rounded-xl">
                                    <User className="w-5 h-5 text-emerald-700" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black tracking-tight">Personal Details</h3>
                                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-0.5">Account Identification</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-8 space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <Label htmlFor="firstName" className="text-xs font-black uppercase tracking-[0.1em] text-slate-500 flex items-center gap-2">
                                        First Name
                                    </Label>
                                    <Input
                                        id="firstName"
                                        value={formData.firstName}
                                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                        disabled={!isEditing}
                                        className={`h-12 rounded-xl border-slate-200 font-black text-[#103021] ${!isEditing ? "bg-transparent opacity-100 border-none shadow-none px-0 text-xl" : "focus:ring-emerald-500 bg-slate-50"}`}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="lastName" className="text-xs font-black uppercase tracking-[0.1em] text-slate-500">
                                        Last Name
                                    </Label>
                                    <Input
                                        id="lastName"
                                        value={formData.lastName}
                                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                        disabled={!isEditing}
                                        className={`h-12 rounded-xl border-slate-200 font-black text-[#103021] ${!isEditing ? "bg-transparent opacity-100 border-none shadow-none px-0 text-xl" : "focus:ring-emerald-500 bg-slate-50"}`}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-xs font-black uppercase tracking-[0.1em] text-slate-500 flex items-center gap-2">
                                        <Mail className="w-3.5 h-3.5" /> Email Address
                                    </Label>
                                    <div className="h-12 flex items-center text-slate-600 font-black text-lg">
                                        {user.email}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone" className="text-xs font-black uppercase tracking-[0.1em] text-slate-500 flex items-center gap-2">
                                        <Phone className="w-3.5 h-3.5" /> Phone Number
                                    </Label>
                                    <Input
                                        id="phone"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        disabled={!isEditing}
                                        placeholder="+91 00000 00000"
                                        className={`h-12 rounded-xl border-slate-200 font-black text-[#103021] ${!isEditing ? "bg-transparent opacity-100 border-none shadow-none px-0 text-xl" : "focus:ring-emerald-500 bg-slate-50"}`}
                                    />
                                </div>
                            </div>

                            {isEditing && (
                                <div className="pt-8 border-t border-slate-100 space-y-6">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="p-1.5 bg-rose-50 rounded-lg">
                                            <FileText className="w-4 h-4 text-rose-600" />
                                        </div>
                                        <h4 className="font-black text-[#103021] uppercase tracking-wider text-sm">Security Update</h4>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <Label htmlFor="newPassword" title="Security Requirement" className="text-xs font-black uppercase tracking-widest text-slate-500">
                                                New Password
                                            </Label>
                                            <Input
                                                id="newPassword"
                                                type="password"
                                                value={passwords.newPassword}
                                                onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                                                placeholder="••••••••"
                                                className="h-12 rounded-xl border-slate-200 font-bold focus:ring-emerald-500 shadow-sm bg-white"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="confirmPassword" title="Security Requirement" className="text-xs font-black uppercase tracking-widest text-slate-500">
                                                Confirm New Password
                                            </Label>
                                            <Input
                                                id="confirmPassword"
                                                type="password"
                                                value={passwords.confirmPassword}
                                                onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                                                placeholder="••••••••"
                                                className="h-12 rounded-xl border-slate-200 font-bold focus:ring-emerald-500 shadow-sm bg-white"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Address */}
                <div className="space-y-8">
                    <Card className="rounded-[2.5rem] border-slate-100 shadow-sm overflow-hidden h-full">
                        <CardHeader className="p-8 border-b border-slate-50 bg-slate-50/30">
                            <div className="flex items-center gap-4 text-[#103021]">
                                <div className="p-2 bg-orange-100 rounded-xl">
                                    <MapPin className="w-5 h-5 text-orange-700" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black tracking-tight">Logistics</h3>
                                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-0.5">Shipping Address</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-8 space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="street" className="text-xs font-black uppercase tracking-widest text-slate-500">Street Address</Label>
                                <Input
                                    id="street"
                                    value={formData.street}
                                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                                    disabled={!isEditing}
                                    placeholder="House No., Building Name"
                                    className={`h-12 rounded-xl border-slate-200 font-black text-[#103021] ${!isEditing ? "bg-transparent opacity-100 border-none shadow-none px-0 text-lg" : "focus:ring-emerald-500 bg-slate-50"}`}
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="city" className="text-xs font-black uppercase tracking-widest text-slate-500">City</Label>
                                    <Input
                                        id="city"
                                        value={formData.city}
                                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                        disabled={!isEditing}
                                        className={`h-12 rounded-xl border-slate-200 font-black text-[#103021] ${!isEditing ? "bg-transparent opacity-100 border-none shadow-none px-0 text-lg" : "focus:ring-emerald-500 bg-slate-50"}`}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="state" className="text-xs font-black uppercase tracking-widest text-slate-500">State</Label>
                                    <Input
                                        id="state"
                                        value={formData.state}
                                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                        disabled={!isEditing}
                                        className={`h-12 rounded-xl border-slate-200 font-black text-[#103021] ${!isEditing ? "bg-transparent opacity-100 border-none shadow-none px-0 text-lg" : "focus:ring-emerald-500 bg-slate-50"}`}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="pincode" className="text-xs font-black uppercase tracking-widest text-slate-500">PIN Code</Label>
                                    <Input
                                        id="pincode"
                                        value={formData.pincode}
                                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                                        disabled={!isEditing}
                                        className={`h-12 rounded-xl border-slate-200 font-black text-[#103021] ${!isEditing ? "bg-transparent opacity-100 border-none shadow-none px-0 text-lg" : "focus:ring-emerald-500 bg-slate-50"}`}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="country" className="text-xs font-black uppercase tracking-widest text-slate-500">Country</Label>
                                    <Input
                                        id="country"
                                        value={formData.country}
                                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                                        disabled={!isEditing}
                                        className={`h-12 rounded-xl border-slate-200 font-black text-[#103021] ${!isEditing ? "bg-transparent opacity-100 border-none shadow-none px-0 text-lg" : "focus:ring-emerald-500 bg-slate-50"}`}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Action Buttons */}
            {isEditing && (
                <div className="flex items-center justify-end gap-4 p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-lg sticky bottom-8 z-10 animate-in slide-in-from-bottom-8">
                    <Button
                        onClick={handleCancel}
                        variant="ghost"
                        disabled={isSaving}
                        className="h-12 px-8 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-500 hover:text-slate-800"
                    >
                        Discard Changes
                    </Button>
                    <Button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="h-12 px-10 rounded-2xl bg-[#103021] hover:bg-black text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-emerald-700/20"
                    >
                        {isSaving ? "Saving..." : "Update Portfolio"}
                    </Button>
                </div>
            )}
        </div>
    );
}
