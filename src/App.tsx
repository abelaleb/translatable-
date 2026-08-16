import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import Home from "./pages/Home";
import Services from "./pages/services";
import TranscriptionServices from "./pages/services/TranscriptionServices";
import InterpretationServices from "./pages/services/InterpretationServices";
import AudioVisualServices from "./pages/services/AudioVisualServices";
import LegalCertificationServices from "./pages/services/LegalCertificationServices";
import TranslationServices from "./pages/services/TranslationServices";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import NotFound from "./pages/NotFound";  
import Login from "./pages/login";
import { DashboardLayout } from "./pages/dashboard/DashboardLayout";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import Careers from "./pages/careers";
import Pricing from "./pages/Pricing";
import { ScrollToHashElement } from "./components/ScrollToHashElement";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/login" />;
}
const queryClient = new QueryClient();

const App = () => (
  <AuthProvider>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="transglobal-theme">
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
          <ScrollToHashElement />
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route
                path="/services/translation-services"
                element={<TranslationServices />}
              />
              <Route
                path="/services/interpretation-services"
                element={<InterpretationServices />}
              />
              <Route
                path="/services/audio-visual-services"
                element={<AudioVisualServices />}
              />
              <Route
                path="/services/transcription-services"
                element={<TranscriptionServices />}
              />
              <Route
                path="/services/legal-certification-services"
                element={<LegalCertificationServices />}
              />
              <Route path="/about" element={<About />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/careers" element={<Careers />} />
              {/* <Route path="/register" element={<Register />} /> */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              />
              <Route path="/" element={<Navigate to="/" />} />

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </AuthProvider>
);

export default App;
