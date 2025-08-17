import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/use-auth";
import { AuthScreen } from "@/components/auth/auth-screen";
import { BottomNavigation } from "@/components/ui/bottom-navigation";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import Home from "@/pages/home";
import Workouts from "@/pages/workouts";
import Library from "@/pages/library";
import AI from "@/pages/ai";
import Profile from "@/pages/profile";
import NotFound from "@/pages/not-found";
import { useState } from "react";

function AuthenticatedApp() {
  const [activeTab, setActiveTab] = useState('home');

  const renderCurrentScreen = () => {
    switch (activeTab) {
      case 'home': return <Home />;
      case 'workouts': return <Workouts />;
      case 'library': return <Library />;
      case 'ai': return <AI />;
      case 'profile': return <Profile />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderCurrentScreen()}
      <BottomNavigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
      />
    </div>
  );
}

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mx-auto mb-4" />
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  return <AuthenticatedApp />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <AppContent />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
