// src/pages/caretaker/medicine-reminders.tsx
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pill, User, Plus, Clock } from "lucide-react";

type Reminder = {
  id: string;
  patientName: string;
  medicineName: string;
  time: string;
  dosage: string;
  status: "taken" | "pending";
};

export default function CaretakerMedicineReminders() {
  const [, navigate] = useLocation();
  const { user } = useAuth();

  const { data: reminders = [], isLoading } = useQuery<Reminder[]>({
    queryKey: ["/api/medicine/caretaker", user?.id],
    enabled: !!user?.id,
  });

  if (!user || user.userType !== "caretaker") {
    navigate("/caretaker-login");
    return null;
  }

  return (
    <div className="min-h-screen bg-green-50">
      <header className="bg-white shadow p-4">
        <div className="flex items-center justify-between">
          <h1 className="elderly-text-2xl font-bold text-gray-900">
            Patient Medicine Status
          </h1>
          <button
            onClick={() => navigate("/caretaker-dashboard")}
            className="elderly-text-lg text-green-600 hover:underline"
          >
            Back to Dashboard
          </button>
        </div>
      </header>

      <div className="p-6 space-y-6 max-w-4xl mx-auto">
        {isLoading ? (
          <p className="elderly-text-xl text-center text-gray-600">
            Loading reminders...
          </p>
        ) : reminders.length === 0 ? (
          <Card className="bg-white rounded-2xl p-6 shadow text-center">
            <p className="elderly-text-xl text-gray-700">
              No reminders found. You can add reminders for your patients.
            </p>
            <Button
              className="mt-4 bg-green-600 text-white hover:bg-green-700"
              onClick={() => navigate("/caretaker/add-reminder")}
            >
              <Plus className="h-5 w-5 mr-2" /> Set Reminder
            </Button>
          </Card>
        ) : (
          reminders.map((reminder) => (
            <Card
              key={reminder.id}
              className="bg-white rounded-2xl p-6 shadow-md border-l-4 border-green-500"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-green-500 p-3 rounded-xl">
                    <Pill className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="elderly-text-xl font-bold text-gray-900">
                      {reminder.medicineName}
                    </h2>
                    <p className="elderly-text-base text-gray-600">
                      {reminder.dosage} at {reminder.time}
                    </p>
                  </div>
                </div>
                <div>
                  <span
                    className={`elderly-text-base font-semibold px-3 py-1 rounded-full ${
                      reminder.status === "taken"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {reminder.status === "taken" ? "Taken" : "Pending"}
                  </span>
                </div>
              </div>
              <div className="flex items-center text-gray-600">
                <User className="h-5 w-5 mr-1" />
                {reminder.patientName}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
