import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, PillBottle } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export default function ExpiryTracker() {
  const [, navigate] = useLocation();
  const { user } = useAuth();

  const { data: medicines = [], isLoading } = useQuery({
    queryKey: ["/api/medicines/patient", user?.id],
    enabled: !!user?.id,
  });

  const getExpiryStatus = (expiryDate: string | null) => {
    if (!expiryDate) return { status: "unknown", daysLeft: null, color: "gray" };
    
    const expiry = new Date(expiryDate);
    const now = new Date();
    const diffTime = expiry.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { status: "expired", daysLeft: Math.abs(diffDays), color: "red" };
    } else if (diffDays <= 7) {
      return { status: "expiring_soon", daysLeft: diffDays, color: "red" };
    } else if (diffDays <= 15) {
      return { status: "warning", daysLeft: diffDays, color: "yellow" };
    } else {
      return { status: "safe", daysLeft: diffDays, color: "green" };
    }
  };

  if (!user) {
    navigate("/patient-dashboard");
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="elderly-text-xl">Loading expiry information...</div>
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
            <h1 className="elderly-text-2xl font-bold text-gray-900">Medicine Expiry Tracker</h1>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {medicines.length === 0 ? (
            <div className="col-span-full">
              <Card className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <h3 className="elderly-text-xl font-semibold text-gray-900 mb-2">No Medicines Found</h3>
                <p className="elderly-text-lg text-gray-600">Ask your caretaker to add your medicines.</p>
              </Card>
            </div>
          ) : (
            medicines.map((medicine: any) => {
              const expiryInfo = getExpiryStatus(medicine.expiryDate);
              const borderColor = `border-${expiryInfo.color}-500`;
              const bgColor = `bg-${expiryInfo.color}-100`;
              const textColor = `text-${expiryInfo.color}-800`;

              return (
                <Card
                  key={medicine.id}
                  className={`bg-white rounded-2xl p-6 shadow-lg border-l-4 ${borderColor}`}
                  data-testid={`card-medicine-${medicine.id}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <PillBottle className={`h-8 w-8 text-${expiryInfo.color}-500`} />
                    <div className={`${bgColor} px-3 py-1 rounded-full`}>
                      <span className={`elderly-text-base font-medium ${textColor}`} data-testid={`status-${medicine.id}`}>
                        {expiryInfo.status === "safe" && "Safe"}
                        {expiryInfo.status === "warning" && "Expiring Soon"}
                        {expiryInfo.status === "expiring_soon" && "Expiring Soon"}
                        {expiryInfo.status === "expired" && "Expired"}
                        {expiryInfo.status === "unknown" && "Unknown"}
                      </span>
                    </div>
                  </div>

                  <h3 className="elderly-text-xl font-bold text-gray-900 mb-2" data-testid={`name-${medicine.id}`}>
                    {medicine.name}
                  </h3>

                  {medicine.expiryDate ? (
                    <>
                      <p className="elderly-text-lg text-gray-600 mb-2" data-testid={`expiry-${medicine.id}`}>
                        Expiry: {new Date(medicine.expiryDate).toLocaleDateString()}
                      </p>
                      <p className={`elderly-text-base font-medium ${textColor}`} data-testid={`days-left-${medicine.id}`}>
                        {expiryInfo.status === "expired" 
                          ? `Expired ${expiryInfo.daysLeft} days ago`
                          : `${expiryInfo.daysLeft} days remaining`
                        }
                      </p>
                    </>
                  ) : (
                    <p className="elderly-text-lg text-gray-600 mb-2">No expiry date set</p>
                  )}

                  {expiryInfo.status === "expired" && (
                    <div className="mt-4">
                      <Button className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-xl elderly-text-base font-semibold">
                        Do Not Use
                      </Button>
                    </div>
                  )}
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
