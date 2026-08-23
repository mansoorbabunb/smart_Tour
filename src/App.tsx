import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { SimulatedClockBar } from './components/SimulatedClockBar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { AIChatModal } from './components/AIChatModal';
import { AccountVerificationModal } from './components/AccountVerificationModal';

// Pages
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { DestinationDetailsPage } from './pages/DestinationDetailsPage';
import { CrowdEscapePage } from './pages/CrowdEscapePage';
import { AITripPlannerPage } from './pages/AITripPlannerPage';
import { MyTripsPage } from './pages/MyTripsPage';
import { SavedPlacesPage } from './pages/SavedPlacesPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';

const AppContent: React.FC = () => {
  const { currentPage, isVerificationModalOpen, setIsVerificationModalOpen } = useApp();

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'explore':
        return <ExplorePage />;
      case 'destination-details':
        return <DestinationDetailsPage />;
      case 'crowd-escape':
        return <CrowdEscapePage />;
      case 'ai-planner':
        return <AITripPlannerPage />;
      case 'my-trips':
        return <MyTripsPage />;
      case 'saved':
        return <SavedPlacesPage />;
      case 'dashboard':
        return <UserDashboardPage />;
      case 'login':
        return <LoginPage />;
      case 'signup':
        return <SignupPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div
      className="min-h-screen font-sans text-slate-100 flex flex-col selection:bg-teal-500 selection:text-slate-950"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #0d3836 50%, #0f172a 100%)'
      }}
    >
      {/* Simulation Time Header Bar */}
      <SimulatedClockBar />

      <div className="flex flex-1 w-full relative">
        {/* Frosted Glass Sidebar on Desktop */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar />

          <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto">
            {renderCurrentPage()}
          </main>

          <Footer />
        </div>
      </div>

      {/* Account Verification Modal */}
      <AccountVerificationModal
        isOpen={isVerificationModalOpen}
        onClose={() => setIsVerificationModalOpen(false)}
      />

      {/* Floating AI Concierge Chat Widget */}
      <AIChatModal />

      {/* Floating Notifications */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
