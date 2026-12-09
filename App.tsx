import { useCallback, useState } from 'react';
import { BackgroundMusic } from './components/BackgroundMusic';
import { CaptainAmericaCursor } from './components/CaptainAmericaCursor';
import { Hero } from './components/Hero';
import { InteractiveBackdrop } from './components/InteractiveBackdrop';
import { Navbar } from './components/Navbar';
import { OverviewPageSection } from './components/OverviewPageSection';
import { ScrollWalker3D } from './components/ScrollWalker3D';
import { SkillPageSection } from './components/SkillPageSection';
import { SKILL_PAGES, type PageId } from './data/portfolioPages';

const DEFAULT_MESSAGE =
  "Hi, I'm Sai Mistary. I build Website Design, Automation Maker workflows, and Full Stack App solutions.";

const TOPIC_RESPONSES: Record<PageId, string> = {
  home: DEFAULT_MESSAGE,
  'website-design':
    'Website Design — Responsive, interactive web interfaces focused on visual clarity, layout craft, and smooth user experience.',
  'automation-maker':
    'Automation Maker — Automated workflows and system integrations designed to remove repetitive manual work.',
  'full-stack-app':
    'Full Stack App — End-to-end application development covering frontend interfaces, backend logic, and APIs.',
  overview:
    'Sai Mistary — Core skills: Website Design, Automation Maker, and Full Stack App development.',
};

export default function App() {
  const [message, setMessage] = useState(DEFAULT_MESSAGE);
  const [startDelay, setStartDelay] = useState(550);
  const [activeTopic, setActiveTopic] = useState<PageId | null>(null);

  const handleNavigate = useCallback((pageId: PageId) => {
    const target = document.getElementById(pageId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (pageId === 'home') {
      setStartDelay(0);
      setActiveTopic(null);
      setMessage(DEFAULT_MESSAGE);
    }
  }, []);

  const handleSelectTopic = useCallback((pageId: PageId) => {
    setStartDelay(0);
    setActiveTopic(pageId);
    setMessage(TOPIC_RESPONSES[pageId] ?? DEFAULT_MESSAGE);
  }, []);

  const handleResetHome = useCallback(() => {
    handleNavigate('home');
  }, [handleNavigate]);

  return (
    <div className="relative min-h-screen w-full text-white">
      <InteractiveBackdrop />
      <Navbar
        onNavigate={handleNavigate}
        onResetHome={handleResetHome}
      />

      <main className="relative z-[1]">
        <Hero
          message={message}
          startDelay={startDelay}
          activeTopic={activeTopic}
          onSelectTopic={handleSelectTopic}
          onOpenPage={handleNavigate}
          onReset={() => {
            setStartDelay(0);
            setActiveTopic(null);
            setMessage(DEFAULT_MESSAGE);
          }}
        />

        {SKILL_PAGES.map((page) => (
          <SkillPageSection
            key={page.id}
            page={page}
            onNavigate={handleNavigate}
          />
        ))}

        <OverviewPageSection onNavigate={handleNavigate} />
      </main>
      <ScrollWalker3D />
      <BackgroundMusic />
      <CaptainAmericaCursor />
    </div>
  );
}
