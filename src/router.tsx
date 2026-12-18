import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { normalizePublicHead } from "./lib/public-head";
import { routeTree } from "./routeTree.gen";

const normalizedHeads = new WeakSet<object>();

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    scrollToTopSelectors: [".public-page-content", ".campaign-scroll-content"],
    defaultPreloadStaleTime: 0,
  });

  for (const route of Object.values(router.routesById)) {
    const originalHead = route.options.head;
    if (!originalHead || normalizedHeads.has(originalHead) || route.id === "__root__") continue;
    const updatedHead = async (context: Parameters<NonNullable<typeof originalHead>>[0]) => {
      const head = await originalHead(context);
      if (!head) return head;
      const params = (context as { params: Record<string, string> }).params;
      const path = route.fullPath.replace(/\$([A-Za-z]+)/g, (_match: string, key: string) => params[key] ?? "");
      return normalizePublicHead(head, path);
    };
    normalizedHeads.add(updatedHead);
    route.update({ head: updatedHead });
  }
  return router;
};
