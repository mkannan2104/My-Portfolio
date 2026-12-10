import { siteConfig } from '@/config';

export function Footer() {
  return (
    <footer className="border-t border-border pt-8 pb-16 font-mono text-xs leading-relaxed text-subtle lg:pb-0">
      <p>
        © {new Date().getFullYear()} {siteConfig.name}. Built with React, TypeScript and Tailwind
        CSS.
      </p>
    </footer>
  );
}
