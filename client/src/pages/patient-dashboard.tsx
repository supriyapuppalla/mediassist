import { useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Heart, PillBottle, Calendar, Stethoscope, Lightbulb, Volume2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useVoice } from "@/hooks/use-voice";
import EmergencyButton from "@/components/emergency-button";
import VoiceReminderModal from "@/components/voice-reminder-modal";

export default function PatientDashboard() {
  const [, navigate] = useLocation();
  const { user, logout } = useAuth();
  const { speak, isPlaying } = useVoice();

  useEffect(() => {
    if (user) {
      speak(`Welcome to MediAssist, ${user.fullName}. I will help you with your medicines today.`);
    }
  }, [user, speak]);

  const { data: medicines = [] } = useQuery({
    queryKey: ["/api/medicines/patient", user?.id],
    enabled: !!user?.id,
  });

  const { data: appointments = [] } = useQuery({
    queryKey: ["/api/appointments/patient", user?.id],
    enabled: !!user?.id,
  });

  const medicinesDueCount = medicines.filter((med: any) => {
    const now = new Date();
    const medicineTime = new Date();
    const [hours, minutes] = med.time.split(':');
    medicineTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    return now >= medicineTime;
  }).length;

  const expiringMedicinesCount = medicines.filter((med: any) => {
    if (!med.expiryDate) return false;
    const expiry = new Date(med.expiryDate);
    const now = new Date();
    const diffTime = expiry.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 15 && diffDays > 0;
  }).length;

  const upcomingAppointments = appointments.filter((apt: any) => apt.status === "upcoming");

  if (!user) {
    navigate("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <EmergencyButton />

      {/* Header */}
      <header className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Heart className="h-8 w-8 text-green-500" />
            <h1 className="elderly-text-2xl font-bold text-gray-900">MediAssist</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-green-100 px-3 py-2 rounded-full">
              <Volume2 className="h-5 w-5 text-green-500" />
              <span className="elderly-text-base text-green-600">
                {isPlaying ? "Speaking..." : "Voice Ready"}
              </span>
            </div>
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

      {/* Welcome Message */}
      <div className="p-6">
        <div className="card-green rounded-2xl p-6 mb-6">
          <h2 className="elderly-text-2xl font-semibold text-gray-900 mb-2">
            Welcome, {user.fullName}!
          </h2>
          <p className="elderly-text-lg text-gray-700">Let me help you with your medicines today.</p>
        </div>

        {/* Main Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {/* Medicine Reminders Card */}
          <Card
            className="bg-white hover:bg-gray-50 rounded-2xl p-8 shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
            onClick={() => navigate("/medicine-reminders")}
            data-testid="card-medicine-reminders"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-green-500 p-4 rounded-2xl">
                <PillBottle className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="elderly-text-xl font-semibold text-gray-900">Medicine Reminders</h3>
                <p className="elderly-text-base text-gray-600">Today's medicines</p>
              </div>
            </div>
            <div className="bg-red-100 p-3 rounded-xl">
              <span className="elderly-text-lg font-medium text-red-800" data-testid="text-medicines-due">
                {medicinesDueCount} medicines due
              </span>
            </div>
          </Card>

          {/* Medicine Expiry Card */}
          <Card
            className="bg-white hover:bg-gray-50 rounded-2xl p-8 shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
            onClick={() => navigate("/expiry-tracker")}
            data-testid="card-expiry-tracker"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-yellow-500 p-4 rounded-2xl">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="elderly-text-xl font-semibold text-gray-900">Medicine Expiry</h3>
                <p className="elderly-text-base text-gray-600">Check expiry dates</p>
              </div>
            </div>
            <div className="bg-yellow-100 p-3 rounded-xl">
              <span className="elderly-text-lg font-medium text-yellow-800" data-testid="text-expiring-medicines">
                {expiringMedicinesCount} expiring soon
              </span>
            </div>
          </Card>

          {/* Doctor Appointments Card */}
          <Card
            className="bg-white hover:bg-gray-50 rounded-2xl p-8 shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
            onClick={() => navigate("/appointments")}
            data-testid="card-appointments"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-blue-600 p-4 rounded-2xl">
                <Stethoscope className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="elderly-text-xl font-semibold text-gray-900">Doctor Visits</h3>
                <p className="elderly-text-base text-gray-600">Upcoming appointments</p>
              </div>
            </div>
            <div className="bg-blue-100 p-3 rounded-xl">
              <span className="elderly-text-lg font-medium text-blue-800" data-testid="text-upcoming-appointments">
                {upcomingAppointments.length > 0 ? `Next: ${upcomingAppointments[0]?.date}` : "No upcoming appointments"}
              </span>
            </div>
          </Card>

          {/* Health Tips Card */}
          <Card
            className="bg-white hover:bg-gray-50 rounded-2xl p-8 shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
            onClick={() => navigate("/health-tips")}
            data-testid="card-health-tips"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-purple-600 p-4 rounded-2xl">
                <Lightbulb className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="elderly-text-xl font-semibold text-gray-900">Daily Health Tips</h3>
                <p className="elderly-text-base text-gray-600">Stay healthy</p>
              </div>
            </div>
            <div className="bg-purple-100 p-3 rounded-xl">
              <span className="elderly-text-lg font-medium text-purple-800">Today's tip ready</span>
            </div>
          </Card>
        </div>
      </div>

      <VoiceReminderModal />
    </div>
  );
}
