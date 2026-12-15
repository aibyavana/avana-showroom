import { createFileRoute, redirect } from "@tanstack/react-router";

// Market Hitch page archived Dec 2026 (see archive/README.md).
export const Route = createFileRoute("/market-hitch")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
  component: () => null,
});
