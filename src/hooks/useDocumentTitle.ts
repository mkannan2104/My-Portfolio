import { useEffect } from 'react';

import { siteConfig } from '@/config';

const baseTitle = `${siteConfig.name} — ${siteConfig.role}`;

/** Sets the tab title for a page; pass nothing for the default title. */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${siteConfig.name}` : baseTitle;
  }, [title]);
}
