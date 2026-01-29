import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import About from "./pages/About";
import Team from "./pages/Team";
import WhatWeDo from "./pages/WhatWeDo";
import Education from "./pages/Education";
import Tourism from "./pages/Tourism";
import Charity from "./pages/Charity";
import EventsPage from "./pages/EventsPage";
import GetInvolved from "./pages/GetInvolved";
import GalleryPage from "./pages/GalleryPage";
import News from "./pages/News";
import UpcomingEvents from "./pages/UpcomingEvents";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Donate from "./pages/Donate";
import NotFound from "./pages/NotFound";
import HomecomingTours from "./pages/programs/HomecomingTours";
import EducationalPrograms from "./pages/programs/EducationalPrograms";
import EconomicPartnerships from "./pages/programs/EconomicPartnerships";
import CommunityBuilding from "./pages/programs/CommunityBuilding";
import HeritagePreservation from "./pages/programs/HeritagePreservation";
import HumanitarianOutreach from "./pages/programs/HumanitarianOutreach";
import PrivacyPolicy from "./pages/PrivacyPolicy";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/what-we-do/education" element={<Education />} />
          <Route path="/what-we-do/tourism" element={<Tourism />} />
          <Route path="/what-we-do/charity" element={<Charity />} />
          <Route path="/what-we-do/events" element={<EventsPage />} />
          <Route path="/programs/homecoming-tours" element={<HomecomingTours />} />
          <Route path="/programs/educational-programs" element={<EducationalPrograms />} />
          <Route path="/programs/economic-partnerships" element={<EconomicPartnerships />} />
          <Route path="/programs/community-building" element={<CommunityBuilding />} />
          <Route path="/programs/heritage-preservation" element={<HeritagePreservation />} />
          <Route path="/programs/humanitarian-outreach" element={<HumanitarianOutreach />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/events" element={<UpcomingEvents />} />
          <Route path="/news/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
