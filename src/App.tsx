import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import NationalTeams from "./pages/NationalTeams";
import TeamDetail from "./pages/TeamDetail";
import Championships from "./pages/Championships";
import ChampionshipDetail from "./pages/ChampionshipDetail";
import MatchDetail from "./pages/MatchDetail";
import ClubTeamDetail from "./pages/ClubTeamDetail";
import History from "./pages/History";
import PlayerStatsCategory from "./pages/PlayerStatsCategory";
import Sponsors from "./pages/Sponsors";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          <Navigation />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/national-teams" element={<NationalTeams />} />
              <Route path="/national-teams/:teamId" element={<TeamDetail />} />
              <Route path="/championships" element={<Championships />} />
              <Route path="/championships/:competitionId" element={<ChampionshipDetail />} />
              <Route path="/championships/:competitionId/match/:matchId" element={<MatchDetail />} />
              <Route path="/teams/:teamId" element={<ClubTeamDetail />} />
              <Route path="/history" element={<History />} />
              <Route path="/history/:category" element={<PlayerStatsCategory />} />
              <Route path="/sponsors" element={<Sponsors />} />
              <Route path="/contact" element={<Contact />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <BackToTop />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
