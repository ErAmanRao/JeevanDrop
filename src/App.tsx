import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MobileBottomNav from '@/components/MobileBottomNav';
import ToastContainer from '@/components/ui/ToastContainer';
import ErrorBoundary from '@/components/ErrorBoundary';

import LandingPage from '@/pages/LandingPage';
import FindBloodPage from '@/pages/FindBloodPage';
import EmergencyPage from '@/pages/EmergencyPage';
import BloodBanksPage from '@/pages/BloodBanksPage';
import HospitalsPage from '@/pages/HospitalsPage';
import DonorsPage from '@/pages/DonorsPage';
import HowItWorksPage from '@/pages/HowItWorksPage';
import AboutPage from '@/pages/AboutPage';
import FAQPage from '@/pages/FAQPage';
import ContactPage from '@/pages/ContactPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import SourceDetailPage from '@/pages/SourceDetailPage';
import RequestTrackingPage from '@/pages/RequestTrackingPage';
import NotificationsPage from '@/pages/NotificationsPage';
import PrivacyPage from '@/pages/PrivacyPage';
import TermsPage from '@/pages/TermsPage';

import PatientDashboard from '@/pages/dashboards/PatientDashboard';
import HospitalDashboard from '@/pages/dashboards/HospitalDashboard';
import HospitalRequests from '@/pages/dashboards/HospitalRequests';
import HospitalInventory from '@/pages/dashboards/HospitalInventory';
import HospitalNetwork from '@/pages/dashboards/HospitalNetwork';
import BloodBankDashboard from '@/pages/dashboards/BloodBankDashboard';
import BloodBankInventory from '@/pages/dashboards/BloodBankInventory';
import BloodBankRequests from '@/pages/dashboards/BloodBankRequests';
import BloodBankReservations from '@/pages/dashboards/BloodBankReservations';
import BloodBankExpiry from '@/pages/dashboards/BloodBankExpiry';
import BloodBankAlerts from '@/pages/dashboards/BloodBankAlerts';
import DonorDashboard from '@/pages/dashboards/DonorDashboard';
import DonorRequests from '@/pages/dashboards/DonorRequests';
import AdminDashboard from '@/pages/dashboards/AdminDashboard';
import AdminOrganizations from '@/pages/dashboards/AdminOrganizations';
import AdminVerification from '@/pages/dashboards/AdminVerification';
import AdminAnalytics from '@/pages/dashboards/AdminAnalytics';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ErrorBoundary>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout><LandingPage /></Layout>} />
          <Route path="/find-blood" element={<Layout><FindBloodPage /></Layout>} />
          <Route path="/emergency" element={<Layout><EmergencyPage /></Layout>} />
          <Route path="/blood-banks" element={<Layout><BloodBanksPage /></Layout>} />
          <Route path="/blood-banks/register" element={<Layout><RegisterPage orgType="blood_bank" /></Layout>} />
          <Route path="/hospitals" element={<Layout><HospitalsPage /></Layout>} />
          <Route path="/hospitals/register" element={<Layout><RegisterPage orgType="hospital" /></Layout>} />
          <Route path="/donors" element={<Layout><DonorsPage /></Layout>} />
          <Route path="/how-it-works" element={<Layout><HowItWorksPage /></Layout>} />
          <Route path="/about" element={<Layout><AboutPage /></Layout>} />
          <Route path="/faq" element={<Layout><FAQPage /></Layout>} />
          <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
          <Route path="/login" element={<Layout><LoginPage /></Layout>} />
          <Route path="/register" element={<Layout><RegisterPage /></Layout>} />
          <Route path="/source/:id" element={<Layout><SourceDetailPage /></Layout>} />
          <Route path="/request/:id" element={<Layout><RequestTrackingPage /></Layout>} />
          <Route path="/notifications" element={<Layout><NotificationsPage /></Layout>} />
          <Route path="/privacy" element={<Layout><PrivacyPage /></Layout>} />
          <Route path="/terms" element={<Layout><TermsPage /></Layout>} />

          {/* Dashboards (no main nav/footer) */}
          <Route path="/patient/dashboard" element={<PatientDashboard />} />
          <Route path="/hospital/dashboard" element={<HospitalDashboard />} />
          <Route path="/hospital/requests" element={<HospitalRequests />} />
          <Route path="/hospital/inventory" element={<HospitalInventory />} />
          <Route path="/hospital/network" element={<HospitalNetwork />} />
          <Route path="/blood-bank/dashboard" element={<BloodBankDashboard />} />
          <Route path="/blood-bank/inventory" element={<BloodBankInventory />} />
          <Route path="/blood-bank/requests" element={<BloodBankRequests />} />
          <Route path="/blood-bank/reservations" element={<BloodBankReservations />} />
          <Route path="/blood-bank/expiry" element={<BloodBankExpiry />} />
          <Route path="/blood-bank/alerts" element={<BloodBankAlerts />} />
          <Route path="/donor/dashboard" element={<DonorDashboard />} />
          <Route path="/donor/requests" element={<DonorRequests />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/organizations" element={<AdminOrganizations />} />
          <Route path="/admin/verification" element={<AdminVerification />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="*" element={<Layout><LandingPage /></Layout>} />
        </Routes>
        <ToastContainer />
        </ErrorBoundary>
      </BrowserRouter>
    </AppProvider>
  );
}
