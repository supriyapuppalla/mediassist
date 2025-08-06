import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Dumbbell, Apple, Droplet, Activity } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export default function HealthTips() {
  const [, navigate] = useLocation();
  const { user } = useAuth();

  const { data: healthTips = [], isLoading } = useQuery({
    queryKey: ["/api/health-tips"],
  });

  if (!user) {
    navigate("/patient-dashboard");
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="elderly-text-xl">Loading health tips...</div>
      </div>
    );
  }

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "dumbbell":
        return <Dumbbell className="h-6 w-6 text-white" />;
      case "apple-alt":
        return <Apple className="h-6 w-6 text-white" />;
      case "tint":
        return <Droplet className="h-6 w-6 text-white" />;
      case "walking":
        return <Activity className="h-6 w-6 text-white" />;
      default:
        return <Apple className="h-6 w-6 text-white" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "exercise":
        return { bg: "bg-orange-500", text: "text-orange-800", bgLight: "bg-orange-100" };
      case "nutrition":
        return { bg: "bg-green-500", text: "text-green-800", bgLight: "bg-green-100" };
      case "hydration":
        return { bg: "bg-blue-500", text: "text-blue-800", bgLight: "bg-blue-100" };
      case "activity":
        return { bg: "bg-purple-500", text: "text-purple-800", bgLight: "bg-purple-100" };
      default:
        return { bg: "bg-gray-500", text: "text-gray-800", bgLight: "bg-gray-100" };
    }
  };

  const getCategoryTitle = (category: string) => {
    switch (category) {
      case "exercise":
        return "Exercise";
      case "nutrition":
        return "Nutrition";
      case "hydration":
        return "Hydration";
      case "activity":
        return "Activity";
      default:
        return "Health";
    }
  };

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
            <h1 className="elderly-text-2xl font-bold text-gray-900">Daily Health Tips</h1>
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl">
          {healthTips.length === 0 ? (
            <div className="col-span-full">
              <Card className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <h3 className="elderly-text-xl font-semibold text-gray-900 mb-2">No Health Tips Available</h3>
                <p className="elderly-text-lg text-gray-600">Check back later for daily health tips.</p>
              </Card>
            </div>
          ) : (
            healthTips.map((tip: any) => {
              const colors = getCategoryColor(tip.category);
              
              return (
                <Card
                  key={tip.id}
                  className="bg-white rounded-2xl p-6 shadow-lg"
                  data-testid={`card-tip-${tip.id}`}
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`${colors.bg} p-3 rounded-2xl`}>
                      {getIconComponent(tip.icon)}
                    </div>
                    <h3 className="elderly-text-xl font-bold text-gray-900" data-testid={`title-${tip.id}`}>
                      {getCategoryTitle(tip.category)}
                    </h3>
                  </div>
                  
                  <p className="elderly-text-lg text-gray-700 mb-4" data-testid={`content-${tip.id}`}>
                    {tip.content}
                  </p>
                  
                  <div className={`${colors.bgLight} p-3 rounded-xl`}>
                    <span className={`elderly-text-base font-medium ${colors.text}`} data-testid={`goal-${tip.id}`}>
                      {tip.category === "exercise" && "💪 Today's Goal: 5-minute stretch"}
                      {tip.category === "nutrition" && "🍎 Today's Goal: Morning fruit"}
                      {tip.category === "hydration" && "💧 Today's Goal: 8 glasses"}
                      {tip.category === "activity" && "🚶‍♂️ Today's Goal: 15-minute walk"}
                    </span>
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
