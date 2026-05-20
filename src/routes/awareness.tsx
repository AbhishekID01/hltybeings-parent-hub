import { createFileRoute, Outlet, Link, useLocation } from "@tanstack/react-router";

export const Route = createFileRoute("/awareness")({
  head: () => ({
    meta: [
      { title: "Awareness Hub — HLTYBeings" },
      {
        name: "description",
        content:
          "Searchable encyclopedia of viral challenges, digital dangers, age-risk maps, symptoms, platforms and parent talk scripts.",
      },
      { property: "og:title", content: "Awareness Hub — HLTYBeings" },
      {
        property: "og:description",
        content:
          "First-party knowledge base for parents — challenges, dangers, symptoms, age-risk maps, platforms and conversation guides.",
      },
    ],
  }),
  component: AwarenessLayout,
});

const SUB_NAV = [
  { to: "/awareness", label: "Hub" },
  { to: "/awareness/challenges", label: "Challenges" },
  { to: "/awareness/dangers", label: "Dangers" },
  { to: "/awareness/symptoms", label: "Symptoms" },
  { to: "/awareness/age-map", label: "Age Map" },
  { to: "/awareness/platforms", label: "Platforms" },
  { to: "/awareness/talks", label: "Talks" },
] as const;

function AwarenessLayout() {
  const loc = useLocation();
  return (
    <div>
      <div className="sticky top-16 z-30 border-b border-border/50 bg-background/85 backdrop-blur">
        <div className="mx-auto max-w-6xl overflow-x-auto px-4 sm:px-6">
          <nav className="flex items-center gap-1 py-3">
            {SUB_NAV.map((item) => {
              const active =
                item.to === "/awareness"
                  ? loc.pathname === "/awareness"
                  : loc.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={[
                    "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors",
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-muted/50 text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
      <Outlet />
    </div>
  );
}
