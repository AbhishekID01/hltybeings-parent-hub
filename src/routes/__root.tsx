import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { StickyUpgradeBar } from "@/components/sales/StickyUpgradeBar";
import { ExitIntentModal } from "@/components/sales/ExitIntentModal";
import { CrisisHelpBanner } from "@/components/sales/CrisisHelpBanner";
import { AskChat } from "@/components/chat/AskChat";
import { StoryNudge } from "@/components/stories/StoryNudge";
import { DailyStoryModal } from "@/components/stories/DailyStoryModal";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
          <Link
            to="/explore"
            className="inline-flex items-center justify-center rounded-md border-2 border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40"
          >
            Browse the site map →
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "HLTYBeings — Responsible Gaming & Tech Use System" },
      {
        name: "description",
        content:
          "HLTYBeings helps Indian parents balance gaming, screen time and child health with structured daily routines and a WhatsApp guidance bot.",
      },
      { name: "author", content: "HLTYBeings" },
      { name: "theme-color", content: "#e76f51" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "HLTYBeings" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Nunito:wght@500;700;800&family=Fraunces:opsz,wght@9..144,700;9..144,800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <StickyUpgradeBar />
      <ExitIntentModal />
      <CrisisHelpBanner />
      <AskChat />
      <DailyStoryModal />
      <StoryNudge />
      <Toaster richColors position="top-center" />
    </div>
  );
}
