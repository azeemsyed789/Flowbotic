import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import Navigation from "@/components/layout/navigation";
import Home from "@/pages/home";
import Dashboard from "@/pages/dashboard";
import Create from "@/pages/import";
import AppRunner from "@/pages/app-runner";
import About from "@/pages/about";
import Pricing from "@/pages/pricing";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/store">
        <div className="min-h-screen bg-background">
          <Navigation />
          <Dashboard />
        </div>
      </Route>
      <Route path="/create">
        <div className="min-h-screen bg-background">
          <Navigation />
          <Create />
        </div>
      </Route>
      <Route path="/apps/:id">
        <div className="min-h-screen bg-background">
          <Navigation />
          <AppRunner />
        </div>
      </Route>
      <Route path="/about">
        <div className="min-h-screen bg-background">
          <Navigation />
          <About />
        </div>
      </Route>
      <Route path="/pricing">
        <div className="min-h-screen bg-background">
          <Navigation />
          <Pricing />
        </div>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
