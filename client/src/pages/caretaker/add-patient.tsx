// src/pages/caretaker/add-patient.tsx
import { useState } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { UserPlus, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest } from "@/lib/queryClient";

export default function AddPatient() {
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    age: "",
    contact: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await apiRequest("POST", "/api/patients/add", form);
      if (response.ok) {
        toast({
          title: "Patient Added",
          description: "Patient has been registered successfully.",
        });
        setForm({ fullName: "", email: "", password: "", age: "", contact: "" });
      } else {
        throw new Error("Failed to add patient");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not add patient. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (!user || user.userType !== "caretaker") {
    navigate("/caretaker-login");
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-green-300 p-4">
      <div className="w-full max-w-xl">
        <button
          onClick={() => navigate("/caretaker-dashboard")}
          className="mb-4 text-green-800 hover:text-green-900 flex items-center"
        >
          <ArrowLeft className="h-5 w-5 mr-2" /> Back
        </button>

        <Card className="p-8 bg-white rounded-2xl shadow-lg">
          <div className="flex items-center mb-6 space-x-3">
            <UserPlus className="h-8 w-8 text-green-600" />
            <h2 className="elderly-text-2xl font-bold text-gray-900">Add New Patient</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label className="elderly-text-base text-gray-700 mb-1">Full Name</Label>
              <Input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                className="elderly-text-lg"
                required
              />
            </div>

            <div>
              <Label className="elderly-text-base text-gray-700 mb-1">Email</Label>
              <Input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="elderly-text-lg"
                required
              />
            </div>

            <div>
              <Label className="elderly-text-base text-gray-700 mb-1">Password</Label>
              <Input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="elderly-text-lg"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="elderly-text-base text-gray-700 mb-1">Age</Label>
                <Input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  className="elderly-text-lg"
                  required
                />
              </div>
              <div>
                <Label className="elderly-text-base text-gray-700 mb-1">Contact</Label>
                <Input
                  name="contact"
                  value={form.contact}
                  onChange={handleChange}
                  className="elderly-text-lg"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white elderly-text-lg py-3 rounded-xl"
            >
              Register Patient
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
