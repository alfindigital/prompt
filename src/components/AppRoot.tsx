import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { InstallPrompt } from "@/components/InstallPrompt";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import Index from "@/views/Index";

// Astro island mounted at "/". Rendered on the server for the first-visit
// screen; Index reads localStorage only after hydration.
export default function AppRoot() {
  return (
    <TooltipProvider>
      <Sonner />
      <InstallPrompt />
      <ErrorBoundary>
        <Index />
      </ErrorBoundary>
    </TooltipProvider>
  );
}
