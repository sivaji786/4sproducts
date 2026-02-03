import logo from "../assets/LOGO.png";
import { LogOut, User, ShoppingCart, ChevronDown, LayoutDashboard, FileText, Users, UserCircle } from "lucide-react";
import { Button } from "./ui/button";
import { useCartStore } from "../store/cartStore";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface HeaderProps {
  isAdmin?: boolean;
  onLoginClick?: () => void;
  onLogout?: () => void;
  onUserLoginClick?: () => void;
  currentUser?: {
    firstName: string;
    lastName: string;
  } | null;
  onUserLogout?: () => void;
  onCartClick?: () => void;
  onAboutClick?: () => void;
}

export function Header({ isAdmin = false, onLogout, onUserLoginClick, currentUser, onUserLogout, onCartClick, onAboutClick }: HeaderProps) {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <header className="bg-[#103021] sticky top-0 z-50 border-b border-white/10 shadow-lg">
      <div className="w-full lg:w-[85%] mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-row items-center justify-between gap-2 sm:gap-4">
          <button
            onClick={() => window.location.hash = ""}
            className="flex items-center hover:opacity-80 transition-opacity focus:outline-none"
            aria-label="Return to home"
          >
            <img src={logo} alt="Star Trading 4S Foods Logo" className="h-10 sm:h-12 w-auto" />
          </button>

          <div className="flex items-center gap-3 sm:gap-6 ml-1 sm:ml-4">
            <button
              onClick={() => window.location.hash = "home"}
              className="text-white hover:text-[#ffd600] text-[10px] sm:text-sm font-bold transition-colors uppercase tracking-wider"
            >
              Home
            </button>
            <button
              onClick={onAboutClick}
              className="text-white hover:text-[#ffd600] text-[10px] sm:text-sm font-bold transition-colors uppercase tracking-wider whitespace-nowrap"
            >
              About Us
            </button>
          </div>

          <div className="flex items-center gap-4">
            {!isAdmin && (
              <button
                onClick={onCartClick}
                className="relative p-2 text-white hover:text-[#ffd600] transition-colors"
                aria-label="View Cart"
              >
                <ShoppingCart className="h-6 w-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#ffd600] text-[#103021] text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center shadow-md animate-in zoom-in duration-300">
                    {totalItems}
                  </span>
                )}
              </button>
            )}

            <div className="flex items-center gap-2">
              {isAdmin ? (
                <Button
                  onClick={onLogout}
                  variant="outline"
                  className="border-[#ffd600] text-[#ffd600] hover:bg-[#ffd600] hover:text-[#103021]"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              ) : currentUser ? (
                <>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="text-white hover:bg-white/10 hover:text-[#ffd600] gap-2 px-3"
                      >
                        <UserCircle className="w-5 h-5" />
                        <span className="hidden sm:inline font-bold">
                          {currentUser.firstName}
                        </span>
                        <ChevronDown className="w-4 h-4 opacity-50" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56 mt-2" align="end">
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => window.location.hash = "portal/dashboard"}>
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => window.location.hash = "portal/orders"}>
                        <FileText className="mr-2 h-4 w-4" />
                        <span>My Orders</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => window.location.hash = "portal/clients"}>
                        <Users className="mr-2 h-4 w-4" />
                        <span>Client Directory</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => window.location.hash = "portal/profile"}>
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile Settings</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={onUserLogout} className="text-red-600 focus:text-red-600">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Logout</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <>
                  {onUserLoginClick && (
                    <Button
                      onClick={onUserLoginClick}
                      variant="outline"
                      className="border-[#ffd600] text-[#ffd600] hover:bg-[#ffd600] hover:text-[#103021] font-bold shadow-sm"
                      size="sm"
                    >
                      <User className="w-4 h-4 mr-2" />
                      Login
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}