import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import APropos from "./pages/APropos";
import ServicesPage from "./pages/ServicesPage";
import OutilsPage from "./pages/OutilsPage";
import MethodePage from "./pages/MethodePage";
import SecteursPage from "./pages/SecteursPage";
import ContactPage from "./pages/ContactPage";
import AuditAutomatisation from "./pages/outils/AuditAutomatisation";
import GenerateurBusinessPlan from "./pages/outils/GenerateurBusinessPlan";
import DiagnosticDigital from "./pages/outils/DiagnosticDigital";
import DashboardFinancier from "./pages/outils/DashboardFinancier";
import CalculateurROI from "./pages/outils/CalculateurROI";
import GuideStrategique from "./pages/outils/GuideStrategique";
import NotFound from "./pages/NotFound";
import AdminMessages from "./pages/AdminMessages";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/+$/, "")}>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/outils" element={<OutilsPage />} />
          <Route path="/outils/audit-automatisation" element={<AuditAutomatisation />} />
          <Route path="/outils/business-plan" element={<GenerateurBusinessPlan />} />
          <Route path="/outils/diagnostic-digital" element={<DiagnosticDigital />} />
          <Route path="/outils/dashboard-financier" element={<DashboardFinancier />} />
          <Route path="/outils/calculateur-roi" element={<CalculateurROI />} />
          <Route path="/outils/guide-strategique" element={<GuideStrategique />} />
          <Route path="/methode" element={<MethodePage />} />
          <Route path="/secteurs" element={<SecteursPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin/messages" element={<ProtectedRoute><AdminMessages /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
