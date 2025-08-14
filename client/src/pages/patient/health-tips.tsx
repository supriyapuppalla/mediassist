// src/pages/patient/health-tips.tsx
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Dumbbell, Leaf, HeartPulse } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export default function HealthTips() {
  const [, navigate] = useLocation();
  const { user } = useAuth();

  if (!user || user.userType !== "patient") {
    navigate("/patient-login");
    return null;
  }

  const tips = [
    {
      icon: <HeartPulse className="h-6 w-6 text-white" />,
      title: "Stay Hydrated",
      description: "Drink at least 8 glasses of water a day."
    },
    {
      icon: <Dumbbell className="h-6 w-6 text-white" />,
      title: "Simple Exercises",
      description: "Take 20-minute walks or do light stretching daily."
    },
    {
      icon: <Leaf className="h-6 w-6 text-white" />,
      title: "Eat Fresh",
      description: "Include fruits and vegetables in your meals."
    },
    {
      icon: <HeartPulse className="h-6 w-6 text-white" />,
      title: "Regular Checkups",
      description: "Visit your doctor periodically for routine health checks."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-green-200 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="bg-white shadow p-4 rounded-2xl mb-6 flex items-center">
          <button
            onClick={() => navigate("/patient-dashboard")}
            className="text-gray-600 hover:text-gray-900 mr-4"
            data-testid="button-back"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="elderly-text-2xl font-bold text-gray-900">Health Tips</h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tips.map((tip, idx) => (
            <Card
              key={idx}
              className="rounded-2xl bg-white p-6 shadow-lg border-l-4 border-green-500"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-green-500 p-3 rounded-2xl">
                  {tip.icon}
                </div>
                <h3 className="elderly-text-xl font-semibold text-gray-900">{tip.title}</h3>
              </div>
              <p className="elderly-text-base text-gray-700">{tip.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
