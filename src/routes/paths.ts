/** Route path builders — import these instead of hand-writing URLs. */
export const routes = {
  home: '/',
  project: (slug: string) => `/projects/${slug}`,
} as const;
