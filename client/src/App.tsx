// App.tsx
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./lib/auth";

// Shared Pages
import LoginSelection from "@/pages/login-selection";
import PatientLogin from "@/pages/patient-login";
import CaretakerLogin from "@/pages/caretaker-login";
import CreateAccount from "@/pages/create-account";
import NotFound from "@/pages/not-found";

// Patient Pages
import PatientDashboard from "@/pages/patient/patient-dashboard";
import PatientMedicineReminders from "@/pages/patient/medicine-reminders";
import PatientExpiryTracker from "@/pages/patient/expiry-tracker";
import PatientAppointments from "@/pages/patient/appointments";
import PatientHealthTips from "@/pages/patient/health-tips";

// Caretaker Pages
import CaretakerDashboard from "@/pages/caretaker/caretaker-dashboard";
import CaretakerMedicineReminders from "@/pages/caretaker/medicine-reminders";
import CaretakerExpiryTracker from "@/pages/caretaker/expiry";
import CaretakerAddPatient from "@/pages/caretaker/add-patient";
import CaretakerEmergencyAlerts from "@/pages/caretaker/emergency-alerts";


function Router() {
  return (
    <Switch>
      {/* Shared Routes */}
      <Route path="/" component={LoginSelection} />
      <Route path="/patient-login" component={PatientLogin} />
      <Route path="/caretaker-login" component={CaretakerLogin} />
      <Route path="/create-account" component={CreateAccount} />

      {/* Patient Routes */}
      <Route path="/patient-dashboard" component={PatientDashboard} />
      <Route path="/patient/medicine-reminders" component={PatientMedicineReminders} />
      <Route path="/patient/expiry-tracker" component={PatientExpiryTracker} />
      <Route path="/patient/appointments" component={PatientAppointments} />
      <Route path="/patient/health-tips" component={PatientHealthTips} />

      {/* Caretaker Routes */}
      <Route path="/caretaker-dashboard" component={CaretakerDashboard} />
      <Route path="/caretaker/medicine-reminders" component={CaretakerMedicineReminders} />
      <Route path="/caretaker/expiry-tracker" component={CaretakerExpiryTracker} />
      <Route path="/caretaker/add-patient" component={CaretakerAddPatient} />
      <Route path="/caretaker/emergency-alerts" component={CaretakerEmergencyAlerts} />



      {/* Fallback */}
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
