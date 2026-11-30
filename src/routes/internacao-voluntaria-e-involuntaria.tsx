import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/internacao-voluntaria-e-involuntaria")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/blog/diferenca-internacao-voluntaria-involuntaria", statusCode: 301, replace: true });
  },
});
