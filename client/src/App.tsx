import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Context and Layout
import { AppProvider } from "./contexts/AppContext";
import Header from "./components/layout/Header";
import Navigation from "./components/layout/Navigation";

// Main Components
import VehicleEntryForm from "./components/VehicleEntryForm";
import VehicleExitSystem from "./components/VehicleExitSystem";
import ShopOwnerDashboard from "./components/ShopOwnerDashboard";
import DistanceCalculator from "./components/DistanceCalculator";
import BiltyGenerator from "./components/BiltyGenerator";
import AdminPanel from "./components/AdminPanel";

function App() {
  const [activeSection, setActiveSection] = useState('entry');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'entry':
        return <VehicleEntryForm />;
      case 'exit':
        return <VehicleExitSystem />;
      case 'dashboard':
        return <ShopOwnerDashboard />;
      case 'distance':
        return <DistanceCalculator />;
      case 'bilty':
        return <BiltyGenerator />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <VehicleEntryForm />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppProvider>
          <div className="min-h-screen bg-background">
            <Header />
            
            <div className="flex flex-col lg:flex-row gap-6 p-6 max-w-7xl mx-auto">
              {/* Sidebar Navigation */}
              <div className="lg:w-64 flex-shrink-0">
                <Navigation 
                  activeSection={activeSection}
                  onSectionChange={setActiveSection}
                />
              </div>

              {/* Main Content */}
              <div className="flex-1">
                {renderActiveSection()}
              </div>
            </div>
          </div>
          <Toaster />
        </AppProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
