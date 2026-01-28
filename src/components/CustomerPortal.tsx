import { CustomerDashboard } from "./CustomerDashboard";
import { CustomerOrders } from "./CustomerOrders";
import { CustomerProfile } from "./CustomerProfile";
import { CustomerClients } from "./CustomerClients";
import { Header } from "./Header";

interface CustomerPortalProps {
    user: {
        id: string;
        email: string;
        firstName: string;
        lastName: string;
    };
    onLogout: () => void;
    activeTab: "dashboard" | "orders" | "clients" | "profile";
}

export function CustomerPortal({ user, onLogout, activeTab }: CustomerPortalProps) {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header
                currentUser={user}
                onUserLogout={onLogout}
            />

            <div className="flex-1 flex flex-col">
                <main className="flex-1 p-6 lg:p-8 overflow-auto">
                    <div className="max-w-7xl mx-auto">
                        {activeTab === "dashboard" && <CustomerDashboard userId={user.id} />}
                        {activeTab === "orders" && <CustomerOrders userId={user.id} />}
                        {activeTab === "clients" && <CustomerClients userId={user.id} />}
                        {activeTab === "profile" && <CustomerProfile user={user} />}
                    </div>
                </main>
            </div>
        </div>
    );
}
