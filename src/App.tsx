import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Destinations from "./pages/Destinations";
import DestinationDetail from "./pages/DestinationDetail";
import Cuisine from "./pages/Cuisine";
import Gallery from "./pages/Gallery";
import Guide from "./pages/Guide";
import Blog from "./pages/Blog";
import Plan from "./pages/Plan";
import Contact from "./pages/Contact";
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
          <Route path="/gioi-thieu" element={<About />} />
          <Route path="/diem-den" element={<Destinations />} />
          <Route path="/diem-den/:slug" element={<DestinationDetail />} />
          <Route path="/am-thuc" element={<Cuisine />} />
          <Route path="/thu-vien-anh" element={<Gallery />} />
          <Route path="/cam-nang" element={<Guide />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/lap-ke-hoach" element={<Plan />} />
          <Route path="/lien-he" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
