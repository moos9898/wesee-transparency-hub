import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import { Analytics } from "@vercel/analytics/react";
import appCss from "../styles.css?url";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Try again
          </button>
          <a href="/" className="rounded-md border border-input px-4 py-2 text-sm font-medium">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "WeSee — U.S. Corporate Transparency & Economic Contribution" },
      { name: "description", content: "WeSee measures how much major U.S.-operating companies reinvest into the American economy, workforce, and communities. Search, compare, and understand corporate contribution." },
      { name: "theme-color", content: "#1a1f2b" },
      { name: "robots", content: "index, follow" },
      { property: "og:site_name", content: "WeSee" },
      { property: "og:title", content: "WeSee — U.S. Corporate Transparency & Economic Contribution" },
      { property: "og:description", content: "Analytical, neutral scoring of how U.S.-operating companies contribute back to the American economy." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://wesee-transparency-hub.vercel.app/" },
      { property: "og:image", content: "https://wesee-transparency-hub.vercel.app/og-image.svg" },
      { property: "og:image:type", content: "image/svg+xml" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "WeSee — How much do they give back to America? Companies scored 0-100. Every number traces to its source." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "WeSee — U.S. Corporate Transparency & Economic Contribution" },
      { name: "twitter:description", content: "Analytical, neutral scoring of how U.S.-operating companies contribute back to the American economy." },
      { name: "twitter:image", content: "https://wesee-transparency-hub.vercel.app/og-image.svg" },
      { name: "twitter:image:alt", content: "WeSee — How much do they give back to America? Companies scored 0-100. Every number traces to its source." },
    ],
    links: [{ rel: "stylesheet", href: appCss }, { rel: "canonical", href: "https://wesee-transparency-hub.vercel.app/" }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
        <Scripts />
        <Analytics />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <SiteNav />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <Toaster position="top-center" />
    </QueryClientProvider>
  );
}
