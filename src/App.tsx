import { useState, useEffect } from "react";
import { ProductListPage } from "./components/ProductListPage";
import { ProductDetailPage } from "./components/ProductDetailPage";
import { TermsPage } from "./components/TermsPage";
import { AboutUsPage } from "./components/AboutUsPage";
import { PrivacyPolicyPage } from "./components/PrivacyPolicyPage";
import { DeliveryShippingPage } from "./components/DeliveryShippingPage";
import { DisclaimerPage } from "./components/DisclaimerPage";
import { LoginPage } from "./components/LoginPage";
import { UserLoginPage } from "./components/UserLoginPage";
import { UserRegistrationPage } from "./components/UserRegistrationPage";
import { AdminPortal } from "./components/AdminPortal";
import { CustomerPortal } from "./components/CustomerPortal";
import { ViewProductPage } from "./components/ViewProductPage";
import { EditProductPage } from "./components/EditProductPage";
import { AddProductPage } from "./components/AddProductPage";
import { ViewAdminTermsPage } from "./components/ViewAdminTermsPage";
import { EditAdminTermsPage } from "./components/EditAdminTermsPage";
import { CartPage } from "./components/CartPage";
import { CheckoutPage } from "./components/CheckoutPage";
import { Product } from "./types/product";
import { TermsAndConditions } from "./types/terms";
import { Toaster } from "./components/ui/sonner";
import authService from "./services/auth.service";
import productService from "./services/product.service";
import termsService from "./services/terms.service";
import { toast } from "sonner";

type Page = "products" | "detail" | "terms" | "privacy" | "about" | "delivery" | "disclaimer" | "login" | "userLogin" | "userRegister" | "admin" | "customerPortal" | "viewProduct" | "editProduct" | "addProduct" | "viewAdminTerms" | "editAdminTerms" | "checkout" | "cart";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("products");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ id: string; email: string; firstName: string; lastName: string } | null>(null);
  const [adminTab, setAdminTab] = useState<"overview" | "products" | "terms" | "orders" | "quotations" | "customers" | "vendors" | "categories" | "settings" | "media">("overview");
  const [portalTab, setPortalTab] = useState<"dashboard" | "orders" | "clients" | "profile">("dashboard");
  const [isInitializing, setIsInitializing] = useState(true);
  const [redirectPath, setRedirectPath] = useState<string | null>(null);

  // Advanced Hash Syncing
  useEffect(() => {
    const syncWithHash = async () => {
      const hash = window.location.hash.replace("#", "");
      const segments = hash.split("/");
      const primary = segments[0] || "home";

      // Authentication State
      const userData = authService.getUser();
      const isAdmin = userData?.role === 'admin';

      switch (primary) {
        case "home":
          setCurrentPage("products");
          break;

        case "product":
          const productId = segments[1];
          if (productId) {
            setCurrentPage("detail");
            // Fetch if missing
            if (!selectedProduct || selectedProduct.id !== productId) {
              try {
                const allProducts = await productService.getProducts();
                const found = allProducts.find(p => p.id === productId);
                if (found) setSelectedProduct(found);
                else {
                  window.location.hash = "home";
                }
              } catch (err) {
                window.location.hash = "home";
              }
            }
          } else {
            window.location.hash = "home";
          }
          break;

        case "terms":
          setCurrentPage("terms");
          break;

        case "about":
          setCurrentPage("about");
          break;
        case "privacy-policy":
          setCurrentPage("privacy");
          break;
        case "delivery-shipping":
          setCurrentPage("delivery");
          break;
        case "disclaimer":
          setCurrentPage("disclaimer");
          break;

        case "login":
          setCurrentPage("userLogin");
          break;

        case "register":
          setCurrentPage("userRegister");
          break;

        case "checkout":
          if (!userData || isAdmin) {
            setRedirectPath("checkout");
            toast.info("Please login to proceed to checkout");
            window.location.hash = "login";
          } else {
            setCurrentPage("checkout");
          }
          break;

        case "cart":
          setCurrentPage("cart");
          break;

        case "portal":
          if (userData && !isAdmin) {
            const secondary = segments[1] || "dashboard";
            setPortalTab(secondary as any);
            setCurrentPage("customerPortal");
          } else {
            window.location.hash = "home";
          }
          break;

        case "admin":
          if (!isAdmin) {
            setCurrentPage("login");
          } else {
            setIsLoggedIn(true);
            const secondary = segments[1];

            if (secondary === "product") {
              const action = segments[2];
              const id = segments[3];

              if (action === "add") {
                setCurrentPage("addProduct");
              } else if (action === "view" && id) {
                setCurrentPage("viewProduct");
                if (!selectedProduct || selectedProduct.id !== id) {
                  try {
                    const all = await productService.getProducts();
                    setSelectedProduct(all.find(p => p.id === id) || null);
                  } catch (e) { }
                }
              } else if (action === "edit" && id) {
                setCurrentPage("editProduct");
                if (!selectedProduct || selectedProduct.id !== id) {
                  try {
                    const all = await productService.getProducts();
                    setSelectedProduct(all.find(p => p.id === id) || null);
                  } catch (e) { }
                }
              } else {
                setAdminTab("products");
                setCurrentPage("admin");
              }
            } else if (secondary === "terms") {
              const action = segments[2];
              if (action === "view") setCurrentPage("viewAdminTerms");
              else if (action === "edit") setCurrentPage("editAdminTerms");
              else {
                setAdminTab("terms");
                setCurrentPage("admin");
              }
            } else if (secondary === "orders") {
              setAdminTab("orders");
              setCurrentPage("admin");
            } else if (["overview", "products", "orders", "quotations", "customers", "vendors", "categories", "media", "settings", "terms"].includes(secondary || "")) {
              setAdminTab(secondary as any);
              setCurrentPage("admin");
            } else {
              setAdminTab("overview");
              setCurrentPage("admin");
            }
          }
          break;

        default:
          window.location.hash = "home";
      }
    };

    window.addEventListener("hashchange", syncWithHash);

    const init = async () => {
      const token = authService.getToken();
      const userData = authService.getUser();
      if (token && userData) {
        if (userData.role === 'admin') {
          setIsLoggedIn(true);
        } else {
          setCurrentUser({
            id: userData.id.toString(),
            email: userData.email,
            firstName: userData.first_name,
            lastName: userData.last_name,
          });
        }
      }

      await syncWithHash();
      setIsInitializing(false);
    };

    init();
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, [selectedProduct]);

  // Navigation Handlers
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    window.location.hash = `product/${product.id}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    window.location.hash = "home";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLoginClick = () => {
    window.location.hash = "admin";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUserLoginClick = () => {
    window.location.hash = "login";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUserRegisterClick = () => {
    window.location.hash = "register";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUserLogin = (user: { id: string; email: string; firstName: string; lastName: string }) => {
    setCurrentUser(user);
    if (redirectPath) {
      window.location.hash = redirectPath;
      setRedirectPath(null);
    } else {
      window.location.hash = "home";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleUserLogout = () => {
    authService.clearAuth();
    setCurrentUser(null);
    window.location.hash = "home";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUserRegister = () => {
    window.location.hash = "login";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackFromUserAuth = () => {
    window.location.hash = "home";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    window.location.hash = "admin/overview";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    authService.clearAuth();
    setIsLoggedIn(false);
    window.location.hash = "home";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    window.location.hash = `admin/product/view/${product.id}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    window.location.hash = `admin/product/edit/${product.id}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddProduct = () => {
    window.location.hash = "admin/product/add";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToAdmin = () => {
    window.location.hash = "admin/products";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveProduct = async (product: Product) => {
    try {
      if (product.id.startsWith('product-')) {
        const { id, ...productData } = product;
        await productService.createProduct(productData);
        toast.success("Product created successfully!");
      } else {
        await productService.updateProduct(product.id, product);
        toast.success("Product updated successfully!");
      }
      window.location.hash = "admin/products";
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to save product");
    }
  };

  const handleViewPublicSite = () => {
    window.location.hash = "home";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCheckout = () => {
    if (!currentUser) {
      setRedirectPath("checkout");
      toast.info("Please login to proceed to checkout");
      window.location.hash = "login";
    } else {
      window.location.hash = "checkout";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCheckoutSuccess = (orderId: string) => {
    if (currentUser) {
      window.location.hash = "portal";
      toast.success(`Order #${orderId} placed successfully! You can track it in your portal.`);
    } else {
      window.location.hash = "home";
      toast.success(`Order #${orderId} placed successfully as guest! Please save your order ID for reference.`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleTermsClick = () => {
    window.location.hash = "terms";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackFromTerms = () => {
    window.location.hash = "home";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAboutClick = () => {
    window.location.hash = "about";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrivacyClick = () => {
    window.location.hash = "privacy-policy";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackFromPrivacy = () => {
    window.location.hash = "home";
  };

  const handleDeliveryClick = () => {
    window.location.hash = "delivery-shipping";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackFromDelivery = () => {
    window.location.hash = "home";
  };

  const handleDisclaimerClick = () => {
    window.location.hash = "disclaimer";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackFromDisclaimer = () => {
    window.location.hash = "home";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackFromAbout = () => {
    window.location.hash = "home";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewAdminTerms = () => {
    window.location.hash = "admin/terms/view";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEditAdminTerms = () => {
    window.location.hash = "admin/terms/edit";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToAdminFromTerms = () => {
    window.location.hash = "admin/terms";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveAdminTerms = async (terms: TermsAndConditions) => {
    try {
      await termsService.updateTerms(terms as any);
      toast.success("Terms updated successfully!");
      window.location.hash = "admin/terms";
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Failed to save terms");
    }
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#103021] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Render logic
  const renderContent = () => {
    switch (currentPage) {
      case "login":
        return <LoginPage onLogin={handleLogin} />;
      case "userLogin":
        return (
          <UserLoginPage
            onLogin={handleUserLogin}
            onRegister={handleUserRegisterClick}
            onBack={handleBackFromUserAuth}
          />
        );
      case "userRegister":
        return (
          <UserRegistrationPage
            onRegister={handleUserRegister}
            onLogin={handleUserLoginClick}
            onBack={handleBackFromUserAuth}
          />
        );
      case "customerPortal":
        return currentUser ? <CustomerPortal user={currentUser} onLogout={handleUserLogout} activeTab={portalTab} /> : null;
      case "viewProduct":
        return selectedProduct && isLoggedIn ? (
          <ViewProductPage
            product={selectedProduct}
            onBack={handleBackToAdmin}
            onEdit={() => handleEditProduct(selectedProduct)}
            onLogout={handleLogout}
            onViewPublicSite={handleViewPublicSite}
          />
        ) : null;
      case "editProduct":
        return selectedProduct && isLoggedIn ? (
          <EditProductPage
            product={selectedProduct}
            onBack={handleBackToAdmin}
            onSave={handleSaveProduct}
            onLogout={handleLogout}
            onViewPublicSite={handleViewPublicSite}
          />
        ) : null;
      case "addProduct":
        return isLoggedIn ? (
          <AddProductPage
            onBack={handleBackToAdmin}
            onAdd={handleSaveProduct}
            onLogout={handleLogout}
            onViewPublicSite={handleViewPublicSite}
          />
        ) : null;
      case "admin":
        return isLoggedIn ? (
          <AdminPortal
            onLogout={handleLogout}
            onViewProduct={handleViewProduct}
            onEditProduct={handleEditProduct}
            onAddProduct={handleAddProduct}
            onViewTerms={handleViewAdminTerms}
            onEditTerms={handleEditAdminTerms}
            onViewPublicSite={handleViewPublicSite}
            adminTab={adminTab}
          />
        ) : null;
      case "viewAdminTerms":
        return isLoggedIn ? (
          <ViewAdminTermsPage
            onBack={handleBackToAdminFromTerms}
            onEdit={handleEditAdminTerms}
            onLogout={handleLogout}
            onViewPublicSite={handleViewPublicSite}
          />
        ) : null;
      case "editAdminTerms":
        return isLoggedIn ? (
          <EditAdminTermsPage
            onBack={handleBackToAdminFromTerms}
            onSave={handleSaveAdminTerms}
            onLogout={handleLogout}
            onViewPublicSite={handleViewPublicSite}
          />
        ) : null;
      case "detail":
        return selectedProduct ? (
          <ProductDetailPage
            product={selectedProduct}
            onBack={handleBack}
            onProductClick={handleProductClick}
            onLoginClick={handleLoginClick}
            onTermsClick={handleTermsClick}
            onUserLoginClick={handleUserLoginClick}
            currentUser={currentUser}
            onUserLogout={handleUserLogout}
            onCartClick={() => window.location.hash = "cart"}
            onAboutClick={handleAboutClick}
            onPrivacyClick={handlePrivacyClick}
            onDeliveryClick={handleDeliveryClick}
          />
        ) : null;
      case "terms":
        return (
          <TermsPage
            onBack={handleBackFromTerms}
            onLoginClick={handleLoginClick}
            onUserLoginClick={handleUserLoginClick}
            currentUser={currentUser}
            onUserLogout={handleUserLogout}
            onCartClick={() => window.location.hash = "cart"}
            onAboutClick={handleAboutClick}
            onPrivacyClick={handlePrivacyClick}
            onDeliveryClick={handleDeliveryClick}
            onTermsClick={handleTermsClick}
            onDisclaimerClick={handleDisclaimerClick}
          />
        );
      case "about":
        return (
          <AboutUsPage
            onBack={handleBackFromAbout}
            onLoginClick={handleLoginClick}
            onUserLoginClick={handleUserLoginClick}
            currentUser={currentUser}
            onUserLogout={handleUserLogout}
            onCartClick={() => window.location.hash = "cart"}
            onTermsClick={handleTermsClick}
            onPrivacyClick={handlePrivacyClick}
            onDeliveryClick={handleDeliveryClick}
            onDisclaimerClick={handleDisclaimerClick}
          />
        );
      case "privacy":
        return (
          <PrivacyPolicyPage
            onBack={handleBackFromPrivacy}
            onLoginClick={handleLoginClick}
            onUserLoginClick={handleUserLoginClick}
            currentUser={currentUser}
            onUserLogout={handleUserLogout}
            onCartClick={() => window.location.hash = "cart"}
            onTermsClick={handleTermsClick}
            onAboutClick={handleAboutClick}
            onDeliveryClick={handleDeliveryClick}
            onDisclaimerClick={handleDisclaimerClick}
          />
        );
      case "delivery":
        return (
          <DeliveryShippingPage
            onBack={handleBackFromDelivery}
            onLoginClick={handleLoginClick}
            onUserLoginClick={handleUserLoginClick}
            currentUser={currentUser}
            onUserLogout={handleUserLogout}
            onCartClick={() => window.location.hash = "cart"}
            onTermsClick={handleTermsClick}
            onAboutClick={handleAboutClick}
            onPrivacyClick={handlePrivacyClick}
            onDeliveryClick={handleDeliveryClick}
            onDisclaimerClick={handleDisclaimerClick}
          />
        );
      case "disclaimer":
        return (
          <DisclaimerPage
            onBack={handleBackFromDisclaimer}
            onLoginClick={handleLoginClick}
            onUserLoginClick={handleUserLoginClick}
            currentUser={currentUser}
            onUserLogout={handleUserLogout}
            onCartClick={() => window.location.hash = "cart"}
            onTermsClick={handleTermsClick}
            onAboutClick={handleAboutClick}
            onPrivacyClick={handlePrivacyClick}
            onDeliveryClick={handleDeliveryClick}
            onDisclaimerClick={handleDisclaimerClick}
          />
        );
      case "checkout":
        return (
          <CheckoutPage
            currentUser={currentUser}
            onBack={handleBack}
            onSuccess={handleCheckoutSuccess}
            onCartClick={() => window.location.hash = "cart"}
            onAboutClick={handleAboutClick}
            onPrivacyClick={handlePrivacyClick}
            onDeliveryClick={handleDeliveryClick}
            onDisclaimerClick={handleDisclaimerClick}
          />
        );
      case "cart":
        return (
          <CartPage
            onBack={handleBack}
            onCheckout={handleCheckout}
            onLoginClick={handleLoginClick}
            onUserLoginClick={handleUserLoginClick}
            currentUser={currentUser}
            onUserLogout={handleUserLogout}
            onTermsClick={handleTermsClick}
            onAboutClick={handleAboutClick}
            onPrivacyClick={handlePrivacyClick}
            onDeliveryClick={handleDeliveryClick}
            onDisclaimerClick={handleDisclaimerClick}
          />
        );
      default:
        return (
          <ProductListPage
            onProductClick={handleProductClick}
            onLoginClick={handleLoginClick}
            onTermsClick={handleTermsClick}
            onAboutClick={handleAboutClick}
            onPrivacyClick={handlePrivacyClick}
            onDeliveryClick={handleDeliveryClick}
            onDisclaimerClick={handleDisclaimerClick}
            onUserLoginClick={handleUserLoginClick}
            currentUser={currentUser}
            onUserLogout={handleUserLogout}
            onCartClick={() => window.location.hash = "cart"}
          />
        );
    }
  };

  return (
    <>
      {renderContent()}
      <Toaster />
    </>
  );
}