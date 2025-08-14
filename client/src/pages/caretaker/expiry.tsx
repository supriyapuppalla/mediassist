// src/pages/caretaker/expiry.tsx
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Clock, AlertTriangle } from "lucide-react";

type Medicine = {
  id: string;
  name: string;
  expiryDate: string;
  quantity: number;
};

export default function CaretakerExpiryTracker() {
  const [, navigate] = useLocation();
  const { user } = useAuth();

  const { data: medicines = [], isLoading } = useQuery<Medicine[]>({
    queryKey: ["/api/medicines/caretaker", user?.id],
    enabled: !!user?.id,
  });

  if (!user || user.userType !== "caretaker") {
    navigate("/caretaker-login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-300">
      <header className="bg-white shadow p-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigate("/caretaker-dashboard")}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="elderly-text-2xl font-bold text-gray-900 ml-2">
            Expiry Tracker
          </h1>
        </div>
      </header>

      <div className="p-6 max-w-4xl mx-auto space-y-6">
        {isLoading ? (
          <p className="elderly-text-xl text-center text-gray-600">
            Loading expired medicines...
          </p>
        ) : medicines.length === 0 ? (
          <Card className="bg-white rounded-2xl p-8 shadow-md text-center">
            <AlertTriangle className="h-10 w-10 text-yellow-500 mx-auto mb-4" />
            <h3 className="elderly-text-xl font-semibold text-gray-800 mb-2">
              No Expired Medicines
            </h3>
            <p className="elderly-text-base text-gray-600">
              All medicines are within their expiry dates.
            </p>
          </Card>
        ) : (
          medicines.map((medicine) => (
            <Card
              key={medicine.id}
              className="bg-white rounded-2xl p-6 shadow-md border-l-4 border-yellow-500"
            >
              <div className="flex items-center space-x-4 mb-3">
                <div className="bg-yellow-500 p-3 rounded-full">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="elderly-text-xl font-semibold text-gray-900">
                    {medicine.name}
                  </h3>
                  <p className="elderly-text-base text-gray-600">
                    Expired on{" "}
                    {new Date(medicine.expiryDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <p className="elderly-text-base text-gray-700">
                Quantity Remaining: {medicine.quantity}
              </p>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
