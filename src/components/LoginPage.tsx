import { useState, FormEvent } from "react";
import { Eye, EyeOff, LogIn, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Header } from "./Header";
import { Footer } from "./Footer";
import authService from "../services/auth.service";

interface LoginPageProps {
  onLogin: () => void;
}

const DEMO_EMAIL = "admin@startrading.com";
const DEMO_PASSWORD = "admin123";

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await authService.adminLogin(email, password);
      onLogin();
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setError("");
    setLoading(true);

    try {
      await authService.adminLogin(DEMO_EMAIL, DEMO_PASSWORD);
      onLogin();
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Quick login failed");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-lg shadow-lg p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#103021] rounded-full mb-4">
                <LogIn className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-gray-900 mb-2">Admin Login</h1>
              <p className="text-gray-600">Sign in to access the admin portal</p>
            </div>

            {/* Quick Login Button */}
            <div className="mb-6">
              <Button
                type="button"
                onClick={handleQuickLogin}
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600 text-white disabled:opacity-50"
              >
                <Zap className="w-4 h-4 mr-2" />
                {loading ? "Signing in..." : "Quick Login (Demo)"}
              </Button>
              <p className="text-center text-sm text-gray-500 mt-2">
                Uses admin@startrading.com credentials
              </p>
            </div>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or sign in manually</span>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@startrading.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                    className="w-full pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#103021] hover:bg-[#1a4a32] text-white disabled:opacity-50"
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            {/* Demo Credentials Info */}
            <div className="mt-6 p-4 bg-gray-50 rounded border border-gray-200">
              <p className="text-sm text-gray-700 mb-2">
                <strong>Demo Credentials:</strong>
              </p>
              <p className="text-sm text-gray-600">Email: {DEMO_EMAIL}</p>
              <p className="text-sm text-gray-600">Password: {DEMO_PASSWORD}</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
