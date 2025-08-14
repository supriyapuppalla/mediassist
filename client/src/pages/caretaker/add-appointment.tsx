// src/pages/caretaker/add-appointment.tsx
import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, CalendarPlus } from "lucide-react";

export default function AddAppointment() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    patientEmail: "",
    doctorName: "",
    specialty: "",
    hospital: "",
    date: "",
    time: "",
  });

  const mutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/appointments", formData);
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Success", description: "Appointment scheduled." });
      navigate("/caretaker-dashboard");
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to add appointment.", variant: "destructive" });
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-green-100 to-green-300">
      <div className="w-full max-w-2xl">
        <button
          onClick={() => navigate("/caretaker-dashboard")}
          className="mb-6 text-green-700 hover:text-green-900 flex items-center"
          data-testid="button-back"
        >
          <ArrowLeft className="h-6 w-6 mr-2" />
          <span className="elderly-text-lg">Back</span>
        </button>

        <Card className="bg-white rounded-3xl shadow-2xl">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <div className="bg-green-500 p-4 rounded-full inline-block mb-4">
                <CalendarPlus className="h-8 w-8 text-white" />
              </div>
              <h2 className="elderly-text-2xl font-bold text-gray-900">Add Appointment</h2>
              <p className="elderly-text-base text-gray-600 mt-2">Schedule a doctor's visit for the patient</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {[
                { label: "Patient Email", name: "patientEmail", type: "email" },
                { label: "Doctor Name", name: "doctorName" },
                { label: "Specialty", name: "specialty" },
                { label: "Hospital", name: "hospital" },
                { label: "Date", name: "date", type: "date" },
                { label: "Time", name: "time", type: "time" },
              ].map(({ label, name, type = "text" }) => (
                <div key={name}>
                  <Label className="block elderly-text-lg font-medium text-gray-900 mb-2">{label}</Label>
                  <Input
                    type={type}
                    name={name}
                    value={(formData as any)[name]}
                    onChange={handleChange}
                    className="w-full p-4 elderly-text-lg border-2 border-gray-300 rounded-xl focus:border-green-500"
                    placeholder={`Enter ${label.toLowerCase()}`}
                    required
                  />
                </div>
              ))}

              <Button
                type="submit"
                disabled={mutation.isPending}
                className="w-full bg-green-500 hover:bg-green-600 text-white elderly-text-xl font-semibold py-4 px-6 rounded-xl mt-6"
              >
                {mutation.isPending ? "Adding..." : "Add Appointment"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
