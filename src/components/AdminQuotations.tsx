import { useState, useEffect } from "react";
import quotationService, { Quotation } from "../services/quotation.service";
import {
    Eye,
    XCircle,
    Send,
    Loader2,
    FileText
} from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

export function AdminQuotations() {
    const [quotations, setQuotations] = useState<Quotation[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedQuote, setSelectedQuote] = useState<Quotation | null>(null);
    const [isUpdating, setIsUpdating] = useState(false);
    const [adminResponse, setAdminResponse] = useState("");
    const [quotedAmount, setQuotedAmount] = useState("");

    const fetchQuotations = async () => {
        try {
            setLoading(true);
            const data = await quotationService.getQuotations();
            setQuotations(data);
        } catch (error) {
            console.error("Failed to fetch quotations:", error);
            toast.error("Failed to load quotations");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuotations();
    }, []);

    const handleUpdateStatus = async (id: number, status: Quotation['status']) => {
        try {
            setIsUpdating(true);
            await quotationService.updateQuotation(id, {
                status,
                admin_response: adminResponse,
                quoted_amount: quotedAmount ? parseFloat(quotedAmount) : undefined
            });
            toast.success(`Quotation updated to ${status}`);
            setSelectedQuote(null);
            setAdminResponse("");
            setQuotedAmount("");
            fetchQuotations();
        } catch (error) {
            console.error("Failed to update quotation:", error);
            toast.error("Failed to update quotation");
        } finally {
            setIsUpdating(false);
        }
    };

    const getStatusColor = (status: Quotation['status']) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            case 'quoted': return 'bg-blue-100 text-blue-800';
            case 'accepted': return 'bg-green-100 text-green-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            case 'cancelled': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center p-12">
                <Loader2 className="w-8 h-8 animate-spin text-[#103021]" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[800px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Quote #</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Customer ID</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Status</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Date</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-900 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {quotations.map((quote) => (
                                <tr key={quote.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <FileText className="w-4 h-4 text-gray-400 mr-2" />
                                            <span className="font-medium text-gray-900">{quote.quote_number}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">#{quote.customer_id}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(quote.status)}`}>
                                            {quote.status.charAt(0).toUpperCase() + quote.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600 text-sm">
                                        {new Date(quote.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => setSelectedQuote(quote)}
                                            className="inline-flex items-center text-[#103021] hover:text-[#1a4a32] font-medium text-sm"
                                        >
                                            <Eye className="w-4 h-4 mr-1" />
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {quotations.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                        No quotation requests found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Quote Details Modal */}
            {selectedQuote && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
                        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-900">Quote Details - {selectedQuote.quote_number}</h2>
                            <button onClick={() => setSelectedQuote(null)} className="text-gray-500 hover:text-gray-700">
                                <XCircle className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto flex-1 space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Status</p>
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedQuote.status)}`}>
                                        {selectedQuote.status.charAt(0).toUpperCase() + selectedQuote.status.slice(1)}
                                    </span>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-500 mb-1">Requested On</p>
                                    <p className="font-medium text-gray-900">{new Date(selectedQuote.created_at).toLocaleString()}</p>
                                </div>
                            </div>

                            {selectedQuote.message && (
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Customer Message</h3>
                                    <div className="bg-blue-50 text-blue-800 p-4 rounded-lg italic">
                                        "{selectedQuote.message}"
                                    </div>
                                </div>
                            )}

                            <div>
                                <h3 className="text-sm font-semibold text-gray-900 mb-2">Requested Items</h3>
                                <div className="border border-gray-200 rounded-lg overflow-hidden">
                                    <table className="w-full text-left">
                                        <thead className="bg-gray-50 border-b border-gray-200">
                                            <tr>
                                                <th className="px-4 py-2 text-xs font-semibold text-gray-600">Product</th>
                                                <th className="px-4 py-2 text-xs font-semibold text-gray-600 text-right">Quantity</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {selectedQuote.items?.map((item, idx) => (
                                                <tr key={idx}>
                                                    <td className="px-4 py-3 text-sm text-gray-900">{item.product_name || `Product #${item.product_id}`}</td>
                                                    <td className="px-4 py-3 text-sm text-gray-900 text-right">{item.quantity}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {selectedQuote.status === 'pending' && (
                                <div className="pt-6 border-t border-gray-200 space-y-4">
                                    <h3 className="text-sm font-semibold text-gray-900">Send Quotation</h3>
                                    <div className="grid grid-cols-1 gap-4">
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Quoted Amount (Total)</label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-2 text-gray-400">₹</span>
                                                <input
                                                    type="number"
                                                    value={quotedAmount}
                                                    onChange={(e) => setQuotedAmount(e.target.value)}
                                                    className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103021] focus:border-transparent"
                                                    placeholder="0.00"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Admin Response</label>
                                            <textarea
                                                value={adminResponse}
                                                onChange={(e) => setAdminResponse(e.target.value)}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#103021] focus:border-transparent min-h-[100px]"
                                                placeholder="Type your response to the customer..."
                                            />
                                        </div>
                                    </div>
                                    <div className="flex gap-3 justify-end">
                                        <Button
                                            variant="outline"
                                            onClick={() => handleUpdateStatus(selectedQuote.id, 'rejected')}
                                            disabled={isUpdating}
                                        >
                                            Reject Request
                                        </Button>
                                        <Button
                                            className="bg-[#103021] hover:bg-[#1a4a32] text-white"
                                            disabled={isUpdating || !quotedAmount}
                                            onClick={() => handleUpdateStatus(selectedQuote.id, 'quoted')}
                                        >
                                            {isUpdating ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Send className="w-4 h-4 mr-2" />}
                                            Send Quotation
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
