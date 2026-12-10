import { Footer, Sidebar } from '@/components/layout';
import {
  About,
  Achievements,
  Contact,
  Education,
  Experience,
  Projects,
  Skills,
} from '@/components/sections';
import { useDocumentTitle, useHashScroll } from '@/hooks';

export function HomePage() {
  useDocumentTitle();
  useHashScroll();

  return (
    <div id="top" className="mx-auto min-h-screen max-w-6xl px-6 sm:px-10 lg:px-16">
      <div className="lg:flex lg:justify-between lg:gap-12">
        <Sidebar />
        <main id="content" className="lg:w-[54%] lg:py-24">
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Achievements />
          <Education />
          <Contact />
          <Footer />
        </main>
      </div>
    </div>
  );
}
