import { Outlet, createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/projects")({
  staticData: { sitemap: false },
  component: () => <Outlet />,
});
