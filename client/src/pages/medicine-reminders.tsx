import { useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, Check } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function MedicineReminders() {
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: medicines = [], isLoading } = useQuery({
    queryKey: ["/api/medicines/patient", user?.id],
    enabled: !!user?.id,
  });

  const { data: todayLogs = [] } = useQuery({
    queryKey: ["/api/medicine-logs/patient", user?.id, new Date().toISOString().split('T')[0]],
    enabled: !!user?.id,
  });

  const markMedicineMutation = useMutation({
    mutationFn: async ({ medicineId, status }: { medicineId: string; status: "taken" | "skipped" }) => {
      const now = new Date();
      const today = now.toISOString().split('T')[0];
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      const medicine = medicines.find((m: any) => m.id === medicineId);
      
      return await apiRequest("POST", "/api/medicine-logs", {
        medicineId,
        patientId: user?.id,
        scheduledTime: medicine?.time,
        actualTime: status === "taken" ? currentTime : null,
        status,
        date: today,
      });
    },
    onSuccess: (_, { status }) => {
      toast({
        title: status === "taken" ? "Medicine Taken" : "Medicine Skipped",
        description: status === "taken" ? "Great! Your medicine has been recorded." : "We've noted that you skipped this medicine.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/medicine-logs/patient"] });
    },
  });

  const getMedicineStatus = (medicineId: string, scheduledTime: string) => {
    const log = todayLogs.find((log: any) => 
      log.medicineId === medicineId && log.scheduledTime === scheduledTime
    );
    return log?.status || "pending";
  };

  const isMedicineDue = (scheduledTime: string) => {
    const now = new Date();
    const [hours, minutes] = scheduledTime.split(':');
    const medicineTime = new Date();
    medicineTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    return now >= medicineTime;
  };

  if (!user) {
    navigate("/patient-dashboard");
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="elderly-text-xl">Loading your medicines...</div>
      </div>
    );
  }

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
            <h1 className="elderly-text-2xl font-bold text-gray-900">Today's Medicines</h1>
          </div>
          <div className="bg-green-100 px-4 py-2 rounded-full">
            <span className="elderly-text-base text-green-600 font-medium">
              {new Date().toLocaleDateString()}
            </span>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="space-y-6 max-w-4xl">
          {medicines.length === 0 ? (
            <Card className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <h3 className="elderly-text-xl font-semibold text-gray-900 mb-2">No Medicines Scheduled</h3>
              <p className="elderly-text-lg text-gray-600">Ask your caretaker to add your medicines.</p>
            </Card>
          ) : (
            medicines.map((medicine: any) => {
              const status = getMedicineStatus(medicine.id, medicine.time);
              const isDue = isMedicineDue(medicine.time);
              const borderColor = status === "taken" ? "border-gray-300" : 
                                  status === "skipped" ? "border-red-300" :
                                  isDue ? "border-green-500" : "border-yellow-500";

              return (
                <Card key={medicine.id} className={`bg-white rounded-2xl p-6 shadow-lg border-l-4 ${borderColor} ${status !== "pending" ? "opacity-75" : ""}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-2xl ${status === "taken" ? "bg-gray-400" : isDue ? "bg-green-500" : "bg-yellow-500"}`}>
                        {status === "taken" ? (
                          <Check className="h-6 w-6 text-white" />
                        ) : (
                          <Clock className="h-6 w-6 text-white" />
                        )}
                      </div>
                      <div>
                        <h3 className="elderly-text-2xl font-bold text-gray-900" data-testid={`text-medicine-time-${medicine.id}`}>
                          {medicine.time}
                        </h3>
                        <p className="elderly-text-lg text-gray-600" data-testid={`text-medicine-name-${medicine.id}`}>
                          {medicine.name}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-2">
                        <div 
                          className="w-4 h-4 rounded-full" 
                          style={{ backgroundColor: medicine.color }}
                          data-testid={`indicator-medicine-color-${medicine.id}`}
                        ></div>
                        <span className="elderly-text-lg text-gray-600" data-testid={`text-medicine-color-${medicine.id}`}>
                          {medicine.colorName}
                        </span>
                      </div>
                      <span className="elderly-text-base text-gray-500" data-testid={`text-medicine-dosage-${medicine.id}`}>
                        {medicine.dosage}
                      </span>
                    </div>
                  </div>
                  
                  {/* Status Section */}
                  <div className="border-t pt-4">
                    {status === "pending" ? (
                      <div className="flex items-center justify-between">
                        <span className="elderly-text-lg font-medium text-gray-900">
                          Did you take this medicine?
                        </span>
                        <div className="flex space-x-4">
                          <Button
                            onClick={() => markMedicineMutation.mutate({ medicineId: medicine.id, status: "taken" })}
                            disabled={markMedicineMutation.isPending}
                            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl elderly-text-lg font-semibold"
                            data-testid={`button-taken-${medicine.id}`}
                          >
                            ✓ Yes
                          </Button>
                          <Button
                            onClick={() => markMedicineMutation.mutate({ medicineId: medicine.id, status: "skipped" })}
                            disabled={markMedicineMutation.isPending}
                            variant="secondary"
                            className="bg-gray-300 hover:bg-gray-400 text-gray-900 px-8 py-3 rounded-xl elderly-text-lg font-semibold"
                            data-testid={`button-skipped-${medicine.id}`}
                          >
                            ✗ No
                          </Button>
                        </div>
                      </div>
                    ) : status === "taken" ? (
                      <div className="bg-green-100 p-4 rounded-xl text-center">
                        <span className="elderly-text-lg font-medium text-green-600" data-testid={`status-taken-${medicine.id}`}>
                          ✓ Taken
                        </span>
                      </div>
                    ) : status === "skipped" ? (
                      <div className="bg-red-100 p-4 rounded-xl text-center">
                        <span className="elderly-text-lg font-medium text-red-600" data-testid={`status-skipped-${medicine.id}`}>
                          ✗ Skipped
                        </span>
                      </div>
                    ) : (
                      <div className="bg-yellow-100 p-4 rounded-xl text-center">
                        <span className="elderly-text-lg font-medium text-yellow-600" data-testid={`status-upcoming-${medicine.id}`}>
                          Upcoming
                        </span>
                      </div>
                    )}
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
