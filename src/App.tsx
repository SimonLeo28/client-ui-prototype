import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ProductionProvider } from "@/context/ProductionContext";
import Dashboard from "./pages/Dashboard";
import ProductionEntry from "./pages/ProductionEntry";
import ControlPanel from "./pages/ControlPanel";
import Reports from "./pages/Reports";
import PalletImages from "./pages/PalletImages";
import NotFound from "./pages/NotFound";
import Settings from "./pages/Settings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <ProductionProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/production-entry" element={<ProductionEntry />} />
            <Route path="/control-panel" element={<ControlPanel />} />
            <Route path="/images" element={<PalletImages />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ProductionProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
