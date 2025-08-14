import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, User } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";

export default function PatientLogin() {
  const [, navigate] = useLocation();
  const { login } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginMutation = useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const response = await apiRequest("POST", "/api/auth/login", credentials);
      return response.json();
    },
    onSuccess: (user) => {
      if (user.userType === "patient") {
        login(user);
        navigate("/patient-dashboard");  // ✅ now it goes to the correct place
      } else {
        toast({
          title: "Error",
          description: "This account is not a patient account.",
          variant: "destructive",
        });
      }
    },    
    onError: () => {
      toast({
        title: "Login Failed",
        description: "Invalid email or password.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      loginMutation.mutate({ email, password });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-green-500 to-green-700">
      <div className="w-full max-w-md">
        <button
          onClick={() => navigate("/")}
          className="mb-6 text-white hover:text-green-100 flex items-center"
          data-testid="button-back"
        >
          <ArrowLeft className="h-6 w-6 mr-2" />
          <span className="elderly-text-lg">Back</span>
        </button>
        
        <Card className="bg-white rounded-3xl shadow-2xl">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="bg-green-500 p-4 rounded-full inline-block mb-4">
                <User className="h-8 w-8 text-white" />
              </div>
              <h2 className="elderly-text-2xl font-bold text-gray-900">Patient Login</h2>
              <p className="elderly-text-base text-gray-600 mt-2">Welcome back! Please sign in</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label className="block elderly-text-lg font-medium text-gray-900 mb-3">Email</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-4 elderly-text-lg border-2 border-gray-300 rounded-xl focus:border-green-500"
                  placeholder="Enter your email"
                  required
                  data-testid="input-email"
                />
              </div>

              <div>
                <Label className="block elderly-text-lg font-medium text-gray-900 mb-3">Password</Label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-4 elderly-text-lg border-2 border-gray-300 rounded-xl focus:border-green-500"
                  placeholder="Enter your password"
                  required
                  data-testid="input-password"
                />
              </div>

              <Button
                type="submit"
                disabled={loginMutation.isPending}
                className="w-full bg-green-500 hover:bg-green-600 text-white elderly-text-xl font-semibold py-4 px-6 rounded-xl mt-8"
                data-testid="button-signin"
              >
                {loginMutation.isPending ? "Signing In..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
