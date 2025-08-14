// src/pages/caretaker/emergency-alerts.tsx
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Card } from "@/components/ui/card";
import { AlertCircle, Phone, Ambulance, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EmergencyAlerts() {
  const [, navigate] = useLocation();
  const { user } = useAuth();

  if (!user || user.userType !== "caretaker") {
    navigate("/caretaker-login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-300">
      {/* Header */}
      <header className="bg-white shadow p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate("/caretaker-dashboard")}
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-6 w-6 mr-2" />
            </button>
            <h1 className="elderly-text-2xl font-bold text-gray-900">Emergency Alerts</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="p-6 max-w-2xl mx-auto space-y-6">
        <Card className="bg-white rounded-2xl p-6 shadow-md text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="bg-red-500 p-4 rounded-full">
              <AlertCircle className="h-10 w-10 text-white" />
            </div>
            <h2 className="elderly-text-xl font-bold text-gray-900">Immediate Emergency</h2>
            <p className="elderly-text-lg text-gray-600">
              If your patient needs immediate assistance, contact emergency services or call their family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full">
              <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 px-6 rounded-xl elderly-text-lg font-semibold">
                <Phone className="h-5 w-5 mr-2" /> Call Family
              </Button>
              <Button variant="secondary" className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 py-3 px-6 rounded-xl elderly-text-lg font-semibold">
                <Ambulance className="h-5 w-5 mr-2" /> Call Ambulance
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
