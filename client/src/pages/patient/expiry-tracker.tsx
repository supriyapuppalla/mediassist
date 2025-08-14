// src/pages/patient/expiry-tracker.tsx
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { AlertTriangle, CalendarX } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export default function PatientExpiryTracker() {
  const [, navigate] = useLocation();
  const { user } = useAuth();

  const { data: expired = [], isLoading } = useQuery({
    queryKey: ["/api/medicines/expired", user?.id],
    enabled: !!user?.id,
  });

  if (!user || user.userType !== "patient") {
    navigate("/patient-login");
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="elderly-text-xl">Loading expired medicines...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-green-200 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="bg-white shadow p-4 rounded-2xl mb-6">
          <h1 className="elderly-text-2xl font-bold text-gray-900">Expired Medicines</h1>
        </header>

        {expired.length === 0 ? (
          <Card className="bg-white p-6 rounded-2xl shadow text-center">
            <p className="elderly-text-lg text-gray-600">No expired medicines found.</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {expired.map((medicine: any) => (
              <Card
                key={medicine.id}
                className="rounded-2xl p-6 shadow-md border-l-4 border-red-500 bg-white"
              >
                <div className="flex justify-between items-center mb-2">
                  <h2 className="elderly-text-xl font-bold text-gray-900">
                    {medicine.name}
                  </h2>
                  <div className="flex items-center text-red-600">
                    <AlertTriangle className="h-5 w-5 mr-1" />
                    Expired
                  </div>
                </div>
                <div className="elderly-text-base text-gray-700">
                  <p><strong>Expiry Date:</strong> {new Date(medicine.expiryDate).toLocaleDateString()}</p>
                  <p><strong>Dosage:</strong> {medicine.dosage}</p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
