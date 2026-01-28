import { useState, useEffect } from "react";
import { Header } from "./Header";
import { Product } from "../types/product";
import { getImageUrl } from "../utils/imageHelper";
import productService from "../services/product.service";
import dashboardService from "../services/dashboard.service";
import termsService from "../services/terms.service";
import {
  Package,
  TrendingUp,
  ShoppingCart,
  Users,
  Eye,
  Edit,
  Trash2,
  Plus,
  LayoutDashboard,
  Menu,
  X,
  ExternalLink,
  MessageSquare,
  Truck,
  Settings,
  Image,
  Layers,
} from "lucide-react";
import { Button } from "./ui/button";

import { AdminOrders } from "./AdminOrders";
import { AdminQuotations } from "./AdminQuotations";
import { AdminCustomers } from "./AdminCustomers";
import { AdminVendors } from "./AdminVendors";
import { AdminCategories } from "./AdminCategories";
import { AdminSettings } from "./AdminSettings";
import { AdminMedia } from "./AdminMedia";

interface AdminPortalProps {
  onLogout: () => void;
  onViewProduct: (product: Product) => void;
  onEditProduct: (product: Product) => void;
  onAddProduct: () => void;
  onViewTerms: () => void;
  onEditTerms: () => void;
  onViewPublicSite: () => void;
  adminTab: "overview" | "products" | "terms" | "orders" | "quotations" | "customers" | "vendors" | "categories" | "settings" | "media";
}

export function AdminPortal({ onLogout, onViewProduct, onEditProduct, onAddProduct, onViewTerms, onEditTerms, onViewPublicSite, adminTab }: AdminPortalProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // State for API data
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [terms, setTerms] = useState<any>(null);

  // Fetch data based on active tab
  useEffect(() => {
    const fetchData = async () => {
      try {
        if (adminTab === 'overview') {
          const [statsRes, activityRes] = await Promise.all([
            dashboardService.getStats(),
            dashboardService.getRecentActivity(),
          ]);
          setStats(statsRes.data.data);
          setRecentActivity(activityRes.data.data);
        } else if (adminTab === 'products') {
          const products = await productService.getProducts();
          setProducts(products);
        } else if (adminTab === 'terms') {
          const response = await termsService.getTerms();
          setTerms(response.data.data);
        }
      } catch (err: any) {
        console.error('Failed to load data:', err);
      }
    };

    fetchData();
  }, [adminTab]);

  // Delete handlers


  // Statistics cards for dashboard
  const statsCards = stats ? [
    {
      title: "Total Products",
      value: stats.totalProducts || 0,
      icon: Package,
      color: "bg-blue-500",
      change: "+2 this month",
    },
    {
      title: "Total Revenue",
      value: stats.totalRevenue || "₹0",
      icon: TrendingUp,
      color: "bg-green-500",
      change: stats.revenueChange || "+0%",
    },
    {
      title: "Orders",
      value: stats.totalOrders?.toString() || "0",
      icon: ShoppingCart,
      color: "bg-purple-500",
      change: stats.ordersChange || "+0",
    },
    {
      title: "Active Vendors",
      value: stats.activeVendors?.toString() || "0",
      icon: Truck,
      color: "bg-indigo-500",
      change: "All systems active",
    },
    {
      title: "Avg Order Value",
      value: "₹1,450",
      icon: TrendingUp,
      color: "bg-cyan-500",
      change: "+2% vs last week",
    },
  ] : [];

  const menuItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "products", label: "Product Management", icon: Package },
    { id: "categories", label: "Categories", icon: Layers },
    { id: "orders", label: "Orders Management", icon: ShoppingCart },
    { id: "quotations", label: "Quotations", icon: MessageSquare },
    { id: "customers", label: "Customer Management", icon: Users },
    { id: "vendors", label: "Vendor Management", icon: Truck },
    { id: "media", label: "Media Library", icon: Image },
    { id: "terms", label: "Terms and Conditions", icon: Edit },
    { id: "settings", label: "Site Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header isAdmin onLogout={onLogout} />

      <div className="flex-1 flex">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-20 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Left Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out lg:transform-none ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
            } `}
        >
          <div className="h-full flex flex-col">
            {/* Mobile Close Button */}
            <div className="lg:hidden flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-gray-900">Menu</h2>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            {/* Menu Items */}
            <nav className="flex-1 p-4 space-y-2">
              {menuItems.map((item: any) => (
                <button
                  key={item.id}
                  onClick={() => {
                    window.location.hash = `admin/${item.id}`;
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${adminTab === item.id
                    ? "bg-[#103021] text-white shadow-md"
                    : "text-gray-700 hover:bg-gray-100"
                    } `}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Mobile Menu Button */}
          <div className="lg:hidden bg-white border-b border-gray-200 p-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
            >
              <Menu className="w-6 h-6" />
              <span>Menu</span>
            </button>
          </div>

          <div className="flex-1 overflow-auto">
            <div className="w-full mx-auto px-4 sm:px-6 py-8">
              {/* Page Header */}
              <div className="mb-8">
                <h1 className="text-gray-900 mb-2">
                  {menuItems.find(item => item.id === adminTab)?.label || "Admin Portal"}
                </h1>
                <p className="text-gray-600">
                  {adminTab === "overview" && "Monitor your business performance"}
                  {adminTab === "products" && "Manage your product catalog"}
                  {adminTab === "orders" && "Manage customer e-commerce orders"}
                  {adminTab === "quotations" && "Review and respond to customer quotes"}
                  {adminTab === "customers" && "Manage registered customer accounts"}
                  {adminTab === "vendors" && "Manage product suppliers and vendors"}
                  {adminTab === "categories" && "Organize your product categories"}
                  {adminTab === "media" && "Browse and manage all product images"}
                  {adminTab === "terms" && "Manage your terms and conditions"}
                  {adminTab === "settings" && "Configure site-wide settings and SEO"}
                </p>
              </div>

              {/* Overview Tab */}
              {adminTab === "overview" && (
                <div className="space-y-6">
                  {/* Statistics Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {statsCards.map((stat: any, index: number) => (
                      <div
                        key={index}
                        className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-200"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className={`${stat.color} p-3 rounded-xl shadow-sm`}>
                            <stat.icon className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-sm font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                            {stat.change}
                          </span>
                        </div>
                        <h3 className="text-gray-500 text-sm font-medium mb-1">{stat.title}</h3>
                        <p className="text-gray-900 text-3xl font-bold">{stat.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Recent Activity */}
                  <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
                    <h2 className="text-gray-900 mb-4">Recent Activity</h2>
                    <div className="space-y-4">
                      {recentActivity && recentActivity.length > 0 ? (
                        recentActivity.slice(0, 4).map((activity: any) => (
                          <div
                            key={activity.id}
                            className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
                          >
                            <div>
                              <p className="text-gray-900">{activity.action}</p>
                              {activity.product && (
                                <p className="text-sm text-gray-600">{activity.product}</p>
                              )}
                            </div>
                            <p className="text-sm text-gray-500">{activity.time}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500">No recent activity</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Products Tab */}
              {adminTab === "products" && (
                <div className="space-y-6">
                  {/* Actions Bar */}
                  <div className="flex justify-between items-center">
                    <p className="text-gray-600">
                      Showing {products.length} products
                    </p>
                    <Button className="bg-[#103021] hover:bg-[#1a4a32] text-white" onClick={onAddProduct}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add New Product
                    </Button>
                  </div>

                  {/* Products Table */}
                  <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left min-w-[800px]">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-6 py-3 text-left text-sm text-gray-700">Product</th>
                            <th className="px-6 py-3 text-left text-sm text-gray-700">Category</th>
                            <th className="px-6 py-3 text-left text-sm text-gray-700">Price</th>
                            <th className="px-6 py-3 text-left text-sm text-gray-700">Protein</th>
                            <th className="px-6 py-3 text-right text-sm text-gray-700">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {products.map((product: Product) => (
                            <tr key={product.id} className="hover:bg-gray-50">
                              <td className="px-6 py-4">
                                <div className="flex items-center">
                                  <img
                                    src={getImageUrl(product.image, 'thumb')}
                                    alt={product.name}
                                    className="w-12 h-12 rounded object-cover mr-3"
                                  />
                                  <div>
                                    <p className="text-gray-900">{product.name}</p>
                                    <p className="text-sm text-gray-600 line-clamp-1">
                                      {product.description}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-blue-100 text-blue-800">
                                  {product.category}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-gray-900">₹{product.price}</td>
                              <td className="px-6 py-4 text-gray-900">
                                {product.nutritionalInfo.protein}g
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => onViewProduct(product)}
                                    className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                                    title="View Product"
                                  >
                                    <Eye className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => onEditProduct(product)}
                                    className="p-2 text-gray-600 hover:bg-gray-50 rounded"
                                    title="Edit Product"
                                  >
                                    <Edit className="w-4 h-4" />
                                  </button>
                                  <button className="p-2 text-red-600 hover:bg-red-50 rounded" title="Delete Product">
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}



              {/* Terms Tab */}
              {adminTab === "terms" && (
                <div className="space-y-6">
                  {/* Actions Bar */}
                  <div className="flex justify-between items-center">
                    <p className="text-gray-600">
                      Manage your website terms and conditions
                    </p>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={onViewTerms}>
                        <Eye className="w-4 h-4 mr-2" />
                        View Terms
                      </Button>
                      <Button className="bg-[#103021] hover:bg-[#1a4a32] text-white" onClick={onEditTerms}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Terms
                      </Button>
                    </div>
                  </div>

                  {/* Terms Summary Card */}
                  <div className="bg-white rounded-lg shadow border border-gray-200">
                    <div className="p-6 border-b border-gray-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h2 className="text-gray-900">Terms and Conditions</h2>
                          <p className="text-gray-600 mt-1">Last Updated: {terms?.content?.lastUpdated || "N/A"}</p>
                        </div>
                        <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                          Published
                        </div>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-2">Introduction</p>
                        <p className="text-gray-800 leading-relaxed line-clamp-3">
                          {terms?.content?.introduction || "No introduction available"}
                        </p>
                      </div>

                      <div className="border-t border-gray-200 pt-4">
                        <p className="text-sm text-gray-600 mb-3">Content Overview</p>
                        <div className="grid md:grid-cols-2 gap-3">
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <p className="text-gray-900 text-2xl">{terms?.content?.sections.length}</p>
                            <p className="text-sm text-gray-600">Total Sections</p>
                          </div>
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <p className="text-gray-900 text-2xl">
                              {terms?.content?.sections.reduce((acc: number, section: any) =>
                                acc + (section.content?.length || 0) +
                                (section.subsections?.reduce((subAcc: number, sub: any) => subAcc + sub.items.length, 0) || 0), 0
                              )}
                            </p>
                            <p className="text-sm text-gray-600">Total Points</p>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-gray-200 pt-4">
                        <p className="text-sm text-gray-600 mb-3">Section Titles</p>
                        <div className="flex flex-wrap gap-2">
                          {terms?.content?.sections.slice(0, 6).map((section: any) => (
                            <span
                              key={section.id}
                              className="inline-flex items-center px-3 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-sm"
                            >
                              {section.title.split('. ')[1] || section.title}
                            </span>
                          ))}
                          {terms?.content?.sections.length > 6 && (
                            <span className="inline-flex items-center px-3 py-1 rounded-lg bg-gray-100 text-gray-700 text-sm">
                              +{terms?.content?.sections.length - 6} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Orders Tab */}
              {adminTab === "orders" && (
                <AdminOrders />
              )}

              {/* Quotations Tab */}
              {adminTab === "quotations" && (
                <AdminQuotations />
              )}

              {/* Customers Tab */}
              {adminTab === "customers" && (
                <AdminCustomers />
              )}

              {/* Vendors Tab */}
              {adminTab === "vendors" && (
                <AdminVendors />
              )}

              {/* Categories Tab */}
              {adminTab === "categories" && (
                <AdminCategories />
              )}

              {/* Media Library Tab */}
              {adminTab === "media" && (
                <AdminMedia />
              )}

              {/* Settings Tab */}
              {adminTab === "settings" && (
                <AdminSettings />
              )}
            </div>
          </div>

          <div className="bg-white border-t border-gray-200 p-4">
            <Button className="bg-[#103021] hover:bg-[#1a4a32] text-white" onClick={onViewPublicSite}>
              <ExternalLink className="w-4 h-4 mr-2" />
              View Public Site
            </Button>
          </div>
        </main>
      </div>
    </div>
  );
}