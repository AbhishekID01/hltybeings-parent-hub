import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { KitLayout } from "@/components/kits/KitLayout";
import { getKit, KITS } from "@/data/kits";

export const Route = createFileRoute("/kits/$kitId")({
  head: ({ params }) => {
    const kit = getKit(params.kitId);
    if (!kit) {
      return { meta: [{ title: "Kit not found — HLTYBeings" }] };
    }
    return {
      meta: [
        { title: `${kit.title} — HLTYBeings` },
        { name: "description", content: kit.problem + " " + kit.promise },
        { property: "og:title", content: `${kit.title} — HLTYBeings` },
        { property: "og:description", content: kit.promise },
      ],
    };
  },
  loader: ({ params }) => {
    const kit = getKit(params.kitId);
    if (!kit) throw notFound();
    return { kit };
  },
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="font-display text-2xl font-bold">Something went wrong</h1>
      <p className="mt-3 text-muted-foreground">{error.message}</p>
      <Link to="/kits" className="mt-6 inline-block font-semibold text-primary">
        ← All kits
      </Link>
    </div>
  ),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="font-display text-3xl font-bold">Kit not found</h1>
      <p className="mt-3 text-muted-foreground">
        Try one of these:
      </p>
      <ul className="mt-6 space-y-2">
        {KITS.map((k) => (
          <li key={k.id}>
            <Link
              to="/kits/$kitId"
              params={{ kitId: k.slug }}
              className="font-semibold text-primary hover:underline"
            >
              {k.emoji} {k.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  ),
  component: KitDetailPage,
});

function KitDetailPage() {
  const { kit } = Route.useLoaderData();
  return <KitLayout kit={kit} />;
}
