import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Stethoscope, Check, Phone, MapPin } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export default function Appointments() {
  const [, navigate] = useLocation();
  const { user } = useAuth();

  const { data: appointments = [], isLoading } = useQuery({
    queryKey: ["/api/appointments/patient", user?.id],
    enabled: !!user?.id,
  });

  if (!user) {
    navigate("/patient-dashboard");
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="elderly-text-xl">Loading your appointments...</div>
      </div>
    );
  }

  const upcomingAppointments = appointments.filter((apt: any) => apt.status === "upcoming");
  const pastAppointments = appointments.filter((apt: any) => apt.status === "completed");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate("/patient-dashboard")}
              className="text-gray-600 hover:text-gray-900 mr-2"
              data-testid="button-back"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <h1 className="elderly-text-2xl font-bold text-gray-900">Doctor Visits</h1>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="space-y-6 max-w-4xl">
          {appointments.length === 0 ? (
            <Card className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <h3 className="elderly-text-xl font-semibold text-gray-900 mb-2">No Appointments Scheduled</h3>
              <p className="elderly-text-lg text-gray-600">Ask your caretaker to schedule your doctor visits.</p>
            </Card>
          ) : (
            <>
              {/* Upcoming Appointments */}
              {upcomingAppointments.map((appointment: any) => (
                <Card
                  key={appointment.id}
                  className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-blue-600"
                  data-testid={`card-appointment-${appointment.id}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="bg-blue-600 p-3 rounded-2xl">
                        <Stethoscope className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="elderly-text-2xl font-bold text-gray-900" data-testid={`doctor-${appointment.id}`}>
                          {appointment.doctorName}
                        </h3>
                        <p className="elderly-text-lg text-gray-600" data-testid={`specialty-${appointment.id}`}>
                          {appointment.specialty}
                        </p>
                      </div>
                    </div>
                    <div className="bg-blue-100 px-4 py-2 rounded-full">
                      <span className="elderly-text-base font-medium text-blue-800">Upcoming</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="elderly-text-base text-gray-500 mb-1">Date</p>
                      <p className="elderly-text-lg font-medium text-gray-900" data-testid={`date-${appointment.id}`}>
                        {new Date(appointment.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="elderly-text-base text-gray-500 mb-1">Time</p>
                      <p className="elderly-text-lg font-medium text-gray-900" data-testid={`time-${appointment.id}`}>
                        {appointment.time}
                      </p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="elderly-text-base text-gray-500 mb-1">Hospital</p>
                    <p className="elderly-text-lg font-medium text-gray-900" data-testid={`hospital-${appointment.id}`}>
                      {appointment.hospital}
                    </p>
                  </div>

                  <div className="flex space-x-4">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-xl elderly-text-lg font-semibold">
                      <Phone className="h-5 w-5 mr-2" />
                      Call Clinic
                    </Button>
                    <Button variant="secondary" className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 py-3 px-6 rounded-xl elderly-text-lg font-semibold">
                      <MapPin className="h-5 w-5 mr-2" />
                      Directions
                    </Button>
                  </div>
                </Card>
              ))}

              {/* Past Appointments */}
              {pastAppointments.map((appointment: any) => (
                <Card
                  key={appointment.id}
                  className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-gray-300 opacity-75"
                  data-testid={`card-past-appointment-${appointment.id}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="bg-gray-400 p-3 rounded-2xl">
                        <Check className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="elderly-text-2xl font-bold text-gray-900">
                          {appointment.doctorName}
                        </h3>
                        <p className="elderly-text-lg text-gray-600">
                          {appointment.specialty}
                        </p>
                      </div>
                    </div>
                    <div className="bg-green-100 px-4 py-2 rounded-full">
                      <span className="elderly-text-base font-medium text-green-600">Completed</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="elderly-text-base text-gray-500 mb-1">Date</p>
                      <p className="elderly-text-lg font-medium text-gray-900">
                        {new Date(appointment.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="elderly-text-base text-gray-500 mb-1">Time</p>
                      <p className="elderly-text-lg font-medium text-gray-900">
                        {appointment.time}
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-green-100 p-4 rounded-xl text-center">
                    <span className="elderly-text-lg font-medium text-green-600">✓ Visit Completed</span>
                  </div>
                </Card>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
