import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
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
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">My Profile</h2>
                    <p className="text-gray-600 mt-1">Manage your account information</p>
                </div>
                {!isEditing && (
                    <Button
                        onClick={() => setIsEditing(true)}
                        className="!bg-red-600 hover:!bg-red-700 !text-white shadow-sm w-full sm:w-auto"
                    >
                        Edit Profile
                    </Button>
                )}
            </div>

            {/* Navigation Hub */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="hover:border-emerald-500 transition-colors cursor-pointer group" onClick={() => window.location.hash = "portal/dashboard"}>
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                            <LayoutDashboard className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">Dashboard</h3>
                            <p className="text-xs text-gray-500">View your activity</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                    </CardContent>
                </Card>

                <Card className="hover:border-emerald-500 transition-colors cursor-pointer group" onClick={() => window.location.hash = "portal/orders"}>
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <FileText className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">My Orders</h3>
                            <p className="text-xs text-gray-500">Track your purchases</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                    </CardContent>
                </Card>

                <Card className="hover:border-emerald-500 transition-colors cursor-pointer group" onClick={() => window.location.hash = "portal/clients"}>
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                            <Users className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">Clients</h3>
                            <p className="text-xs text-gray-500">Manage your directory</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                    </CardContent>
                </Card>
            </div>

            {/* Profile Information */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <User className="w-5 h-5" />
                        Personal Information
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="firstName">First Name</Label>
                            <Input
                                id="firstName"
                                value={formData.firstName}
                                onChange={(e) =>
                                    setFormData({ ...formData, firstName: e.target.value })
                                }
                                disabled={!isEditing}
                                className={!isEditing ? "bg-gray-50" : ""}
                            />
                        </div>
                        <div>
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input
                                id="lastName"
                                value={formData.lastName}
                                onChange={(e) =>
                                    setFormData({ ...formData, lastName: e.target.value })
                                }
                                disabled={!isEditing}
                                className={!isEditing ? "bg-gray-50" : ""}
                            />
                        </div>
                    </div>

                    {isEditing && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                            <div>
                                <Label htmlFor="newPassword">New Password (leave blank to keep current)</Label>
                                <Input
                                    id="newPassword"
                                    type="password"
                                    value={passwords.newPassword}
                                    onChange={(e) =>
                                        setPasswords({ ...passwords, newPassword: e.target.value })
                                    }
                                    placeholder="Minimum 6 characters"
                                />
                            </div>
                            <div>
                                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    value={passwords.confirmPassword}
                                    onChange={(e) =>
                                        setPasswords({ ...passwords, confirmPassword: e.target.value })
                                    }
                                    placeholder="Re-enter new password"
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <Label htmlFor="email" className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            Email Address
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            value={user.email}
                            disabled
                            className="bg-gray-50"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Email cannot be changed
                        </p>
                    </div>

                    <div>
                        <Label htmlFor="phone" className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            Phone Number
                        </Label>
                        <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) =>
                                setFormData({ ...formData, phone: e.target.value })
                            }
                            disabled={!isEditing}
                            className={!isEditing ? "bg-gray-50" : ""}
                            placeholder="+91 98765 43210"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Address Information */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <MapPin className="w-5 h-5" />
                        Address Information
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="street">Street Address</Label>
                        <Input
                            id="street"
                            value={formData.street}
                            onChange={(e) =>
                                setFormData({ ...formData, street: e.target.value })
                            }
                            disabled={!isEditing}
                            className={!isEditing ? "bg-gray-50" : ""}
                            placeholder="123 Main Street"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="city">City</Label>
                            <Input
                                id="city"
                                value={formData.city}
                                onChange={(e) =>
                                    setFormData({ ...formData, city: e.target.value })
                                }
                                disabled={!isEditing}
                                className={!isEditing ? "bg-gray-50" : ""}
                                placeholder="Mumbai"
                            />
                        </div>
                        <div>
                            <Label htmlFor="state">State</Label>
                            <Input
                                id="state"
                                value={formData.state}
                                onChange={(e) =>
                                    setFormData({ ...formData, state: e.target.value })
                                }
                                disabled={!isEditing}
                                className={!isEditing ? "bg-gray-50" : ""}
                                placeholder="Maharashtra"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="pincode">PIN Code</Label>
                            <Input
                                id="pincode"
                                value={formData.pincode}
                                onChange={(e) =>
                                    setFormData({ ...formData, pincode: e.target.value })
                                }
                                disabled={!isEditing}
                                className={!isEditing ? "bg-gray-50" : ""}
                                placeholder="400001"
                            />
                        </div>
                        <div>
                            <Label htmlFor="country">Country</Label>
                            <Input
                                id="country"
                                value={formData.country}
                                onChange={(e) =>
                                    setFormData({ ...formData, country: e.target.value })
                                }
                                disabled={!isEditing}
                                className={!isEditing ? "bg-gray-50" : ""}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Action Buttons */}
            {
                isEditing && (
                    <div className="flex gap-3 justify-end">
                        <Button onClick={handleCancel} variant="outline" disabled={isSaving}>
                            Cancel
                        </Button>
                        <Button
                            onClick={handleSave}
                            disabled={isSaving}
                            className="!bg-red-600 hover:!bg-red-700 !text-white"
                        >
                            {isSaving ? "Saving..." : "Save Changes"}
                        </Button>
                    </div>
                )
            }
        </div >
    );
}
