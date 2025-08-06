import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, UserPlus } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";

export default function CreateAccount() {
  const [, navigate] = useLocation();
  const { login } = useAuth();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    userType: "",
    fullName: "",
    email: "",
    phone: "",
    username: "",
    password: "",
  });

  const createAccountMutation = useMutation({
    mutationFn: async (userData: typeof formData) => {
      const response = await apiRequest("POST", "/api/auth/register", userData);
      return response.json();
    },
    onSuccess: (user) => {
      toast({
        title: "Account Created",
        description: "Your account has been created successfully!",
      });
      login(user);
    },
    onError: () => {
      toast({
        title: "Account Creation Failed",
        description: "Please try again with different details.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.userType && formData.fullName && formData.email && formData.username && formData.password) {
      createAccountMutation.mutate(formData);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-purple-600 to-purple-800">
      <div className="w-full max-w-md">
        <button
          onClick={() => navigate("/")}
          className="mb-6 text-white hover:text-purple-100 flex items-center"
          data-testid="button-back"
        >
          <ArrowLeft className="h-6 w-6 mr-2" />
          <span className="elderly-text-lg">Back</span>
        </button>
        
        <Card className="bg-white rounded-3xl shadow-2xl">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="bg-purple-600 p-4 rounded-full inline-block mb-4">
                <UserPlus className="h-8 w-8 text-white" />
              </div>
              <h2 className="elderly-text-2xl font-bold text-gray-900">Create Account</h2>
              <p className="elderly-text-base text-gray-600 mt-2">Join MediAssist today</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label className="block elderly-text-lg font-medium text-gray-900 mb-3">Account Type</Label>
                <Select value={formData.userType} onValueChange={(value) => updateFormData("userType", value)}>
                  <SelectTrigger className="w-full p-4 elderly-text-lg border-2 border-gray-300 rounded-xl focus:border-purple-600" data-testid="select-account-type">
                    <SelectValue placeholder="Select account type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="patient">Patient</SelectItem>
                    <SelectItem value="caretaker">Caretaker/Family Member</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="block elderly-text-lg font-medium text-gray-900 mb-3">Full Name</Label>
                <Input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => updateFormData("fullName", e.target.value)}
                  className="w-full p-4 elderly-text-lg border-2 border-gray-300 rounded-xl focus:border-purple-600"
                  placeholder="Enter your full name"
                  required
                  data-testid="input-fullname"
                />
              </div>

              <div>
                <Label className="block elderly-text-lg font-medium text-gray-900 mb-3">Username</Label>
                <Input
                  type="text"
                  value={formData.username}
                  onChange={(e) => updateFormData("username", e.target.value)}
                  className="w-full p-4 elderly-text-lg border-2 border-gray-300 rounded-xl focus:border-purple-600"
                  placeholder="Choose a username"
                  required
                  data-testid="input-username"
                />
              </div>

              <div>
                <Label className="block elderly-text-lg font-medium text-gray-900 mb-3">Email</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  className="w-full p-4 elderly-text-lg border-2 border-gray-300 rounded-xl focus:border-purple-600"
                  placeholder="Enter your email"
                  required
                  data-testid="input-email"
                />
              </div>

              <div>
                <Label className="block elderly-text-lg font-medium text-gray-900 mb-3">Phone Number</Label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                  className="w-full p-4 elderly-text-lg border-2 border-gray-300 rounded-xl focus:border-purple-600"
                  placeholder="Enter your phone number"
                  data-testid="input-phone"
                />
              </div>

              <div>
                <Label className="block elderly-text-lg font-medium text-gray-900 mb-3">Password</Label>
                <Input
                  type="password"
                  value={formData.password}
                  onChange={(e) => updateFormData("password", e.target.value)}
                  className="w-full p-4 elderly-text-lg border-2 border-gray-300 rounded-xl focus:border-purple-600"
                  placeholder="Create a password"
                  required
                  data-testid="input-password"
                />
              </div>

              <Button
                type="submit"
                disabled={createAccountMutation.isPending}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white elderly-text-xl font-semibold py-4 px-6 rounded-xl mt-8"
                data-testid="button-create-account"
              >
                {createAccountMutation.isPending ? "Creating Account..." : "Create Account"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
