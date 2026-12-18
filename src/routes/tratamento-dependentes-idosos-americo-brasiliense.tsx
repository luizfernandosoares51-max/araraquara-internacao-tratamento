import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/tratamento-dependentes-idosos-americo-brasiliense")({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: "/clinica-recuperacao-idosos-americo-brasiliense", statusCode: 301 }); },
  component: () => null,
});
