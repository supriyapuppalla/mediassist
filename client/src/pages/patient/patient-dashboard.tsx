// src/pages/patient/patient-dashboard.tsx
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Card } from "@/components/ui/card";
import {
  PillBottle,
  AlertTriangle,
  CalendarDays,
  HeartPulse,
  PhoneCall,
  LogOut,
  Heart,
} from "lucide-react";

export default function PatientDashboard() {
  const [, navigate] = useLocation();
  const { user, logout } = useAuth();

  if (!user || user.userType !== "patient") {
    navigate("/patient-login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-300">
      <header className="bg-white shadow p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Heart className="h-8 w-8 text-green-600" />
            <div>
              <h1 className="elderly-text-2xl font-bold text-gray-900">MediAssist</h1>
              <p className="elderly-text-base text-gray-600">Patient Panel</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="elderly-text-lg font-medium text-gray-900">
              Hi, {user.fullName}!
            </span>
            <button
              onClick={logout}
              className="text-gray-600 hover:text-gray-900 elderly-text-lg"
            >
              <LogOut className="inline-block mr-1 h-5 w-5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Medicine Reminders */}
        <Card
          className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg cursor-pointer transition-transform hover:scale-105"
          onClick={() => navigate("/patient/medicine-reminders")}
        >
          <div className="flex items-center space-x-4">
            <div className="bg-green-500 p-4 rounded-2xl">
              <PillBottle className="h-8 w-8 text-white" />
            </div>
            <div>
              <h3 className="elderly-text-xl font-semibold text-gray-900">Medicine Reminders</h3>
              <p className="elderly-text-base text-gray-600">Check your scheduled medicines</p>
            </div>
          </div>
        </Card>

        {/* Expiry Tracker */}
        <Card
          className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg cursor-pointer transition-transform hover:scale-105"
          onClick={() => navigate("/patient/expiry-tracker")}
        >
          <div className="flex items-center space-x-4">
            <div className="bg-yellow-500 p-4 rounded-2xl">
              <AlertTriangle className="h-8 w-8 text-white" />
            </div>
            <div>
              <h3 className="elderly-text-xl font-semibold text-gray-900">Expiry Tracker</h3>
              <p className="elderly-text-base text-gray-600">Know which meds are expiring soon</p>
            </div>
          </div>
        </Card>

        {/* Appointments */}
        <Card
          className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg cursor-pointer transition-transform hover:scale-105"
          onClick={() => navigate("/patient/appointments")}
        >
          <div className="flex items-center space-x-4">
            <div className="bg-indigo-500 p-4 rounded-2xl">
              <CalendarDays className="h-8 w-8 text-white" />
            </div>
            <div>
              <h3 className="elderly-text-xl font-semibold text-gray-900">Appointments</h3>
              <p className="elderly-text-base text-gray-600">Upcoming doctor visits</p>
            </div>
          </div>
        </Card>

        {/* Health Tips */}
        <Card
          className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg cursor-pointer transition-transform hover:scale-105"
          onClick={() => navigate("/patient/health-tips")}
        >
          <div className="flex items-center space-x-4">
            <div className="bg-purple-500 p-4 rounded-2xl">
              <HeartPulse className="h-8 w-8 text-white" />
            </div>
            <div>
              <h3 className="elderly-text-xl font-semibold text-gray-900">Health Tips</h3>
              <p className="elderly-text-base text-gray-600">Daily tips and food suggestions</p>
            </div>
          </div>
        </Card>

        {/* Emergency Button */}
        <Card
          className="bg-red-500 hover:bg-red-600 text-white rounded-2xl p-6 shadow-md cursor-pointer transition-transform hover:scale-105"
          onClick={() => navigate("/caretaker/emergency-alerts")}
        >
          <div className="flex items-center space-x-4">
            <div className="bg-white p-4 rounded-2xl">
              <PhoneCall className="h-8 w-8 text-red-600" />
            </div>
            <div>
              <h3 className="elderly-text-xl font-semibold">Emergency</h3>
              <p className="elderly-text-base">Contact caretaker and ambulance</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
