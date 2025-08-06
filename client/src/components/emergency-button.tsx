import { useMutation } from "@tanstack/react-query";
import { Phone } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function EmergencyButton() {
  const { user } = useAuth();
  const { toast } = useToast();

  const emergencyMutation = useMutation({
    mutationFn: async () => {
      if (!user) return;
      
      return await apiRequest("POST", "/api/emergency-calls", {
        patientId: user.id,
      });
    },
    onSuccess: () => {
      toast({
        title: "Emergency Alert Sent",
        description: "Calling caretaker and emergency services...",
        variant: "destructive",
      });
      
      // In a real implementation, this would initiate actual phone calls
      // For now, we'll show an alert
      alert("Emergency call initiated! Calling caretaker and ambulance...");
    },
    onError: () => {
      toast({
        title: "Emergency Call Failed",
        description: "Please try again or call directly.",
        variant: "destructive",
      });
    },
  });

  const handleEmergencyCall = () => {
    emergencyMutation.mutate();
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={handleEmergencyCall}
        disabled={emergencyMutation.isPending}
        className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-full shadow-lg pulse-animation"
        data-testid="button-emergency"
        aria-label="Emergency Call"
      >
        <Phone className="h-6 w-6" />
      </button>
    </div>
  );
}
