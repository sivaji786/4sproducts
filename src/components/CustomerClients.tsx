import { useState, useEffect } from "react";
import { Plus, Search, Download, Edit, Trash2, Users, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "./ui/table";
import { Label } from "./ui/label";
import { toast } from "sonner";
import customerClientService, { CustomerClient, CreateClientData } from "../services/customerClient.service";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface CustomerClientsProps {
    userId: string;
}

export function CustomerClients({ userId }: CustomerClientsProps) {
    const [view, setView] = useState<"list" | "form">("list");
    const [clients, setClients] = useState<CustomerClient[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [editingClient, setEditingClient] = useState<CustomerClient | null>(null);

    const [formData, setFormData] = useState<CreateClientData>({
        name: "",
        companyName: "",
        mobile: "",
        address: ""
    });

    useEffect(() => {
        if (view === "list") {
            loadClients();
        }
    }, [view]);

    const loadClients = async () => {
        setIsLoading(true);
        try {
            const data = await customerClientService.getClients({
                search: searchTerm
            });
            setClients(data);
        } catch (error) {
            toast.error("Failed to load clients");
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    // Debounce search
    useEffect(() => {
        if (view === "list") {
            const timer = setTimeout(() => {
                loadClients();
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [searchTerm]);

    const handleAddNew = () => {
        setEditingClient(null);
        setFormData({
            name: "",
            companyName: "",
            mobile: "",
            address: ""
        });
        setView("form");
    };

    const handleEdit = (client: CustomerClient) => {
        setEditingClient(client);
        setFormData({
            name: client.name,
            companyName: client.company_name || "",
            mobile: client.mobile,
            address: client.address || ""
        });
        setView("form");
    };

    const handleBack = () => {
        setView("list");
        setEditingClient(null);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            if (editingClient) {
                await customerClientService.updateClient(editingClient.id, formData);
                toast.success("Client updated successfully");
            } else {
                await customerClientService.createClient(formData);
                toast.success("Client added successfully");
            }
            handleBack();
        } catch (error: any) {
            console.error(error);
            toast.error(error.response?.data?.messages?.name || error.response?.data?.messages?.mobile || "Failed to save client");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (confirm("Are you sure you want to delete this client?")) {
            try {
                await customerClientService.deleteClient(id);
                toast.success("Client deleted successfully");
                loadClients();
            } catch (error) {
                toast.error("Failed to delete client");
            }
        }
    };

    const handleExport = () => {
        if (!clients.length) return;

        const headers = ["Name", "Company Name", "Mobile", "Address"];
        const csvContent = [
            headers.join(","),
            ...clients.map(client => [
                `"${client.name}"`,
                `"${client.company_name || ""}"`,
                `"${client.mobile}"`,
                `"${client.address || ""}"`
            ].join(","))
        ].join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "my_clients.csv");
        link.style.visibility = "hidden";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    if (view === "form") {
        return (
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={handleBack}>
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            {editingClient ? "Edit Client" : "Add New Client"}
                        </h2>
                        <p className="text-gray-600 text-sm">
                            {editingClient ? "Update client details below" : "Enter client information to add to your directory"}
                        </p>
                    </div>
                </div>

                <Card className="max-w-2xl">
                    <CardHeader>
                        <CardTitle>Client Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name *</Label>
                                    <Input
                                        id="name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Enter name"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="mobile">Mobile Number *</Label>
                                    <Input
                                        id="mobile"
                                        value={formData.mobile}
                                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                                        placeholder="Enter mobile"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="companyName">Company Name</Label>
                                    <Input
                                        id="companyName"
                                        value={formData.companyName}
                                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                        placeholder="Enter company name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input
                                        id="address"
                                        value={formData.address}
                                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                        placeholder="Enter address details"
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 pt-4">
                                <Button type="button" variant="outline" onClick={handleBack}>
                                    Cancel
                                </Button>
                                <Button type="submit" className="bg-[#103021] text-white" disabled={isSubmitting}>
                                    {isSubmitting ? "Saving..." : (editingClient ? "Update Client" : "Add Client")}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Client Directory</h2>
                    <p className="text-gray-600 mt-1">Manage your customer database</p>
                </div>
                <div className="flex gap-2">
                    <Button onClick={handleExport} variant="outline" className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Export
                    </Button>
                    <Button onClick={handleAddNew} className="bg-[#103021] text-white flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Add Client
                    </Button>
                </div>
            </div>

            <div className="flex items-center gap-2 max-w-sm">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                    <Input
                        placeholder="Search clients..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="rounded-md border bg-white shadow-sm overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-gray-50/50">
                            <TableHead>Name</TableHead>
                            <TableHead>Company</TableHead>
                            <TableHead>Mobile</TableHead>
                            <TableHead>Address</TableHead>
                            <TableHead className="w-[100px] text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center h-24 text-gray-500">
                                    Loading...
                                </TableCell>
                            </TableRow>
                        ) : clients.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center h-48 text-gray-500">
                                    <div className="flex flex-col items-center justify-center gap-2">
                                        <Users className="w-8 h-8 opacity-20" />
                                        <p>No clients found</p>
                                        {searchTerm && <p className="text-sm">Try adjusting your search</p>}
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            clients.map((client) => (
                                <TableRow key={client.id} className="hover:bg-gray-50/50">
                                    <TableCell className="font-medium">{client.name}</TableCell>
                                    <TableCell>{client.company_name || "-"}</TableCell>
                                    <TableCell>{client.mobile}</TableCell>
                                    <TableCell className="max-w-[300px] truncate" title={client.address}>
                                        {client.address || "-"}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleEdit(client)}
                                                className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleDelete(client.id)}
                                                className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
