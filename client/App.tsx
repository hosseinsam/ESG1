import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Placeholder from "./pages/Placeholder";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />

          {/* Solutions Routes */}
          <Route path="/solutions/:id" element={<Placeholder />} />
          <Route path="/solutions/assessment" element={<Placeholder />} />
          <Route path="/solutions/data" element={<Placeholder />} />
          <Route path="/solutions/tokenized" element={<Placeholder />} />
          <Route path="/solutions/dao" element={<Placeholder />} />
          <Route path="/solutions/enterprise" element={<Placeholder />} />
          <Route path="/solutions/ngo" element={<Placeholder />} />
          <Route path="/solutions/partners" element={<Placeholder />} />

          {/* Industries Routes */}
          <Route path="/industries/:id" element={<Placeholder />} />
          <Route path="/industries/ports" element={<Placeholder />} />
          <Route path="/industries/energy" element={<Placeholder />} />
          <Route path="/industries/corporate" element={<Placeholder />} />
          <Route path="/industries/governments" element={<Placeholder />} />

          {/* Main Pages */}
          <Route path="/how-it-works" element={<Placeholder />} />
          <Route path="/platform" element={<Placeholder />} />
          <Route path="/community" element={<Placeholder />} />
          <Route path="/about" element={<Placeholder />} />

          {/* Resources Routes */}
          <Route path="/resources/docs" element={<Placeholder />} />
          <Route path="/resources/api" element={<Placeholder />} />
          <Route path="/resources/blog" element={<Placeholder />} />
          <Route path="/resources/whitepaper" element={<Placeholder />} />

          {/* Footer Links */}
          <Route path="/careers" element={<Placeholder />} />
          <Route path="/contact" element={<Placeholder />} />
          <Route path="/api-docs" element={<Placeholder />} />
          <Route path="/security" element={<Placeholder />} />
          <Route path="/case-studies" element={<Placeholder />} />
          <Route path="/docs" element={<Placeholder />} />
          <Route path="/status" element={<Placeholder />} />
          <Route path="/privacy" element={<Placeholder />} />
          <Route path="/terms" element={<Placeholder />} />
          <Route path="/disclaimer" element={<Placeholder />} />
          <Route path="/compliance" element={<Placeholder />} />
          <Route path="/pricing" element={<Placeholder />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
