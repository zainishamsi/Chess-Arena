import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import Index from "./pages/Index";
import Puzzles from "./pages/Puzzles";
import Learn from "./pages/Learn";
import Watch from "./pages/Watch";
import News from "./pages/News";
import Social from "./pages/Social";
import Tournaments from "./pages/Tournaments";
import Leaderboard from "./pages/Leaderboard";
import History from "./pages/History";
import More from "./pages/More";
import Play from "./pages/Play";
import Game from "./pages/Game";
import Clubs from "./pages/Clubs";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/play" element={<Play />} />
            <Route path="/game" element={<Game />} />
            <Route path="/puzzles" element={<Puzzles />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/watch" element={<Watch />} />
            <Route path="/news" element={<News />} />
            <Route path="/social" element={<Social />} />
            <Route path="/clubs" element={<Clubs />} />
            <Route path="/tournaments" element={<Tournaments />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/history" element={<History />} />
            <Route path="/more" element={<More />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
