import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./lib/auth";
import LoginSelection from "@/pages/login-selection";
import PatientLogin from "@/pages/patient-login";
import CaretakerLogin from "@/pages/caretaker-login";
import CreateAccount from "@/pages/create-account";
import PatientDashboard from "@/pages/patient-dashboard";
import CaretakerDashboard from "@/pages/caretaker-dashboard";
import MedicineReminders from "@/pages/medicine-reminders";
import ExpiryTracker from "@/pages/expiry-tracker";
import Appointments from "@/pages/appointments";
import HealthTips from "@/pages/health-tips";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LoginSelection} />
      <Route path="/patient-login" component={PatientLogin} />
      <Route path="/caretaker-login" component={CaretakerLogin} />
      <Route path="/create-account" component={CreateAccount} />
      <Route path="/patient-dashboard" component={PatientDashboard} />
      <Route path="/caretaker-dashboard" component={CaretakerDashboard} />
      <Route path="/medicine-reminders" component={MedicineReminders} />
      <Route path="/expiry-tracker" component={ExpiryTracker} />
      <Route path="/appointments" component={Appointments} />
      <Route path="/health-tips" component={HealthTips} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
