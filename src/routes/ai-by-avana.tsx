import { createFileRoute, redirect } from "@tanstack/react-router";

// AI by AVANA page archived Dec 2026 (see archive/README.md). Old URL goes to the
// Technology & Innovation section of the consulting page.
export const Route = createFileRoute("/ai-by-avana")({
  beforeLoad: () => {
    throw redirect({ to: "/consulting", hash: "technology", statusCode: 301 });
  },
  component: () => null,
});
