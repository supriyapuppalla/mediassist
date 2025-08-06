import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Heart, PillBottle, Calendar, AlertTriangle, Eye, Phone, Plus } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export default function CaretakerDashboard() {
  const [, navigate] = useLocation();
  const { user, logout } = useAuth();

  const { data: medicines = [] } = useQuery({
    queryKey: ["/api/medicines/caretaker", user?.id],
    enabled: !!user?.id,
  });

  const { data: appointments = [] } = useQuery({
    queryKey: ["/api/appointments/caretaker", user?.id],
    enabled: !!user?.id,
  });

  if (!user) {
    navigate("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Heart className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="elderly-text-2xl font-bold text-gray-900">MediAssist</h1>
              <p className="elderly-text-base text-gray-600">Care Panel</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="elderly-text-lg font-medium text-gray-900">Hi, {user.fullName}!</span>
            <button
              onClick={logout}
              className="text-gray-600 hover:text-gray-900"
              data-testid="button-logout"
            >
              <span className="elderly-text-lg">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="p-6">
        {/* Patient Status Overview */}
        <div className="card-green rounded-2xl p-6 mb-6">
          <h2 className="elderly-text-2xl font-semibold text-gray-900 mb-4">Patient Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl">
              <h4 className="elderly-text-lg font-medium text-gray-900">Patients</h4>
              <p className="elderly-text-base text-gray-600 mt-1">Active patients under care</p>
              <div className="mt-2">
                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full elderly-text-base font-medium">
                  Active
                </span>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl">
              <h4 className="elderly-text-lg font-medium text-gray-900">Today's Medicines</h4>
              <p className="elderly-text-2xl font-bold text-green-500">{medicines.length}</p>
              <p className="elderly-text-base text-gray-600">Scheduled</p>
            </div>
            <div className="bg-white p-4 rounded-xl">
              <h4 className="elderly-text-lg font-medium text-gray-900">Emergency Calls</h4>
              <p className="elderly-text-2xl font-bold text-gray-600">0</p>
              <p className="elderly-text-base text-gray-600">This week</p>
            </div>
          </div>
        </div>

        {/* Main Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Medicine Reminders Management */}
          <Card
            className="bg-white hover:bg-gray-50 rounded-2xl p-8 shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
            onClick={() => alert("Medicine Reminders Management - Feature to be implemented")}
            data-testid="card-manage-medicines"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-green-500 p-4 rounded-2xl">
                <PillBottle className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="elderly-text-xl font-semibold text-gray-900">Medicine Reminders</h3>
                <p className="elderly-text-base text-gray-600">Set medicine time & instructions</p>
              </div>
            </div>
          </Card>

          {/* Appointment Scheduler */}
          <Card
            className="bg-white hover:bg-gray-50 rounded-2xl p-8 shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
            onClick={() => alert("Appointment Management - Feature to be implemented")}
            data-testid="card-manage-appointments"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-blue-600 p-4 rounded-2xl">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="elderly-text-xl font-semibold text-gray-900">Appointment Scheduler</h3>
                <p className="elderly-text-base text-gray-600">Schedule & manage doctor visits</p>
              </div>
            </div>
          </Card>

          {/* Expiry Manager */}
          <Card
            className="bg-white hover:bg-gray-50 rounded-2xl p-8 shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
            onClick={() => alert("Medicine Expiry Management - Feature to be implemented")}
            data-testid="card-manage-expiry"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-yellow-500 p-4 rounded-2xl">
                <AlertTriangle className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="elderly-text-xl font-semibold text-gray-900">Expiry Manager</h3>
                <p className="elderly-text-base text-gray-600">Upload or update medicine info</p>
              </div>
            </div>
          </Card>

          {/* Patient Health Log */}
          <Card
            className="bg-white hover:bg-gray-50 rounded-2xl p-8 shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
            onClick={() => alert("Patient Health Log - Feature to be implemented")}
            data-testid="card-health-log"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-purple-600 p-4 rounded-2xl">
                <Eye className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="elderly-text-xl font-semibold text-gray-900">Patient Health Log</h3>
                <p className="elderly-text-base text-gray-600">See if tablets taken or skipped</p>
              </div>
            </div>
          </Card>

          {/* Emergency Calls History */}
          <Card
            className="bg-white hover:bg-gray-50 rounded-2xl p-8 shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
            onClick={() => alert("Emergency Call History - Feature to be implemented")}
            data-testid="card-emergency-history"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-red-500 p-4 rounded-2xl">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="elderly-text-xl font-semibold text-gray-900">Emergency Calls History</h3>
                <p className="elderly-text-base text-gray-600">See recent emergency taps</p>
              </div>
            </div>
          </Card>

          {/* Add Patient */}
          <Card
            className="bg-white hover:bg-gray-50 rounded-2xl p-8 shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer border-2 border-dashed border-gray-300"
            onClick={() => alert("Add Patient - Feature to be implemented")}
            data-testid="card-add-patient"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-gray-400 p-4 rounded-2xl">
                <Plus className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="elderly-text-xl font-semibold text-gray-900">Add Patient</h3>
                <p className="elderly-text-base text-gray-600">Connect with a new patient</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
