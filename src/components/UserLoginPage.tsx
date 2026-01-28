import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { LogIn, ArrowLeft, UserPlus } from "lucide-react";
import { toast } from "sonner";
import authService from "../services/auth.service";

interface UserLoginPageProps {
  onLogin: (user: { id: string; email: string; firstName: string; lastName: string }) => void;
  onRegister: () => void;
  onBack: () => void;
}

export function UserLoginPage({ onLogin, onRegister, onBack }: UserLoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    setIsLoading(true);

    try {
      const response = await authService.customerLogin(email, password);

      if (response.success) {
        toast.success(`Welcome back, ${response.data.user.first_name} !`);
        onLogin({
          id: response.data.user.id.toString(),
          email: response.data.user.email,
          firstName: response.data.user.first_name,
          lastName: response.data.user.last_name,
        });
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Login failed';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Button
          onClick={onBack}
          variant="ghost"
          className="mb-4 text-gray-700 hover:text-gray-900"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        {/* Login Card */}
        <div className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-red-600 to-orange-600 p-6 sm:p-8">
            <div className="flex justify-center mb-4">
              <div className="bg-white p-3 rounded-lg">
                <h2 className="text-2xl font-bold text-red-600">4S Foods</h2>
              </div>
            </div>
            <h1 className="text-center text-white mb-2">Customer Login</h1>
            <p className="text-center text-white/90 text-sm">
              Sign in to your account to continue
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="email">
                  Email Address <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  required
                  autoComplete="email"
                />
              </div>

              <div>
                <Label htmlFor="password">
                  Password <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                />
              </div>
            </div>

            {/* Demo Credentials */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900 mb-2">
                <strong>Demo Credentials:</strong>
              </p>
              <div className="text-xs text-blue-800 space-y-1">
                <p>Email: demo@customer.com</p>
                <p>Password: password123</p>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white disabled:opacity-50"
            >
              <LogIn className="w-4 h-4 mr-2" />
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>

            {/* Register Link */}
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-3">
                Don't have an account?
              </p>
              <Button
                type="button"
                onClick={onRegister}
                variant="outline"
                className="w-full border-red-600 text-red-600 hover:bg-red-50"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Create New Account
              </Button>
            </div>
          </form>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Secure login powered by Star Trading 4S Foods
          </p>
        </div>
      </div>
    </div>
  );
}
