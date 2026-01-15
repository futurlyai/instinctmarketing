import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { EditorProvider } from "@/components/editor/editor-context";
import { EditorControls } from "@/components/editor/editor-controls";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import About from "@/pages/about";
import Vision from "@/pages/vision";
import Initiate from "@/pages/initiate";
import Systems from "@/pages/systems";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/vision" component={Vision} />
      <Route path="/systems" component={Systems} />
      <Route path="/initiate" component={Initiate} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <EditorProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
          <EditorControls />
        </TooltipProvider>
      </EditorProvider>
    </QueryClientProvider>
  );
}

export default App;