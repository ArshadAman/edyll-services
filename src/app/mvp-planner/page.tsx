import { JsonLd } from "@/components/JsonLd";
import { MvpPlannerView } from "@/components/MvpPlannerView";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Interactive MVP Timeline Estimator & 4-Week Sprint Map | Edyll Services",
  description:
    "Plan your software launch with our free interactive MVP Timeline Estimator, 4-Week Sprint Map, and production feature stack preview.",
  path: "/mvp-planner",
  keywords: [
    "MVP timeline estimator",
    "MVP sprint plan",
    "how long to build an MVP",
  ],
});

export default function MvpPlannerPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "MVP Planner", path: "/mvp-planner" },
        ])}
      />
      <MvpPlannerView />
    </>
  );
}
