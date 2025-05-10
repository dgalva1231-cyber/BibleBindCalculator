import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import About from "@/pages/About";
import RebindingChecklist from "@/pages/RebindingChecklist";
import { CalculatorProvider } from "@/contexts/CalculatorContext";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

function Router() {
  return (
    <div className="bg-leather-cream font-sans min-h-screen dark:bg-[#1C1C1C] dark:text-[#F3EED9] transition-colors duration-200">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Header />
        <Switch>
          <Route path="/" component={Home}/>
          <Route path="/about" component={About}/>
          <Route path="/checklist" component={RebindingChecklist}/>
          <Route component={NotFound} />
        </Switch>
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <CalculatorProvider>
            <Toaster />
            <Router />
          </CalculatorProvider>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
