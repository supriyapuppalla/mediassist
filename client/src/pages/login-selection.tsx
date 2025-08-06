import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Heart, UserPlus, UserCheck } from "lucide-react";

export default function LoginSelection() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-green-500 to-green-700">
      <div className="text-center mb-12">
        <div className="bg-white p-6 rounded-full inline-block mb-4 shadow-lg">
          <Heart className="h-16 w-16 text-green-500" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">MediAssist</h1>
        <p className="elderly-text-xl text-green-100">Voice-Based Medicine Reminder</p>
      </div>

      <div className="w-full max-w-md space-y-6">
        <Card
          className="w-full bg-white hover:bg-gray-50 rounded-2xl p-8 shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
          onClick={() => navigate("/patient-login")}
          data-testid="button-patient-login"
        >
          <div className="flex items-center justify-center space-x-4">
            <UserPlus className="h-12 w-12 text-green-500" />
            <div className="text-left">
              <h3 className="elderly-text-xl font-semibold text-gray-900">Patient Login</h3>
              <p className="elderly-text-base text-gray-600">For medicine reminders</p>
            </div>
          </div>
        </Card>

        <Card
          className="w-full bg-white hover:bg-gray-50 rounded-2xl p-8 shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer"
          onClick={() => navigate("/caretaker-login")}
          data-testid="button-caretaker-login"
        >
          <div className="flex items-center justify-center space-x-4">
            <UserCheck className="h-12 w-12 text-blue-600" />
            <div className="text-left">
              <h3 className="elderly-text-xl font-semibold text-gray-900">Caretaker Login</h3>
              <p className="elderly-text-base text-gray-600">Manage medicines & appointments</p>
            </div>
          </div>
        </Card>

        <div className="text-center mt-8">
          <p className="text-green-100 elderly-text-base">Don't have an account?</p>
          <button
            onClick={() => navigate("/create-account")}
            className="text-white font-semibold elderly-text-lg hover:underline mt-2"
            data-testid="button-create-account"
          >
            Create New Account
          </button>
        </div>
      </div>
    </div>
  );
}
