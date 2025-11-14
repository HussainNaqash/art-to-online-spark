import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PersonalInfo from "./pages/PersonalInfo";
import Address from "./pages/Address";
import Education from "./pages/Education";
import Certifications from "./pages/Certifications";
import Experience from "./pages/Experience";
import ProfileOverview from "./pages/ProfileOverview";
import Applications from "./pages/Applications";
import Documents from "./pages/Documents";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile/personal" element={<PersonalInfo />} />
          <Route path="/profile/address" element={<Address />} />
          <Route path="/profile/education" element={<Education />} />
          <Route path="/profile/certifications" element={<Certifications />} />
          <Route path="/profile/experience" element={<Experience />} />
          <Route path="/profile/overview" element={<ProfileOverview />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/documents" element={<Documents />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
