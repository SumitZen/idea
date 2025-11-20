import { useCallback, useState } from 'react';
import Header from './components/Header';
import MobileNav from './components/MobileNav';
import OverviewSection from './components/OverviewSection';
import HowItWorksSection from './components/HowItWorksSection';
import WhyThisSection from './components/WhyThisSection';
import TeacherPanelSection from './components/TeacherPanelSection';
import StudentFeedbackSection from './components/StudentFeedbackSection';
import AnalyticsSection from './components/AnalyticsSection';
import SiteFooter from './components/SiteFooter';
import type { NavItem } from './types';

const navItems: NavItem[] = [
  { label: 'Overview', target: '#overview' },
  { label: 'Teacher Panel', target: '#teacher-panel' },
  { label: 'Student Feedback', target: '#student-feedback' },
  { label: 'Analytics', target: '#analytics' },
];

const API_BASE = window.CLARITY_API_BASE ?? 'http://localhost:4000';

const App = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleNavigate = useCallback((target: string) => {
    const element = document.querySelector(target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark font-display text-content-light dark:text-content-dark">
      <Header navItems={navItems} onNavigate={handleNavigate} onOpenMobileNav={() => setMobileNavOpen(true)} />
      <MobileNav open={mobileNavOpen} navItems={navItems} onNavigate={handleNavigate} onClose={() => setMobileNavOpen(false)} />
      <main className="flex-grow">
        <OverviewSection onNavigate={handleNavigate} />
        <HowItWorksSection />
        <WhyThisSection />
        <TeacherPanelSection apiBase={API_BASE} />
        <StudentFeedbackSection apiBase={API_BASE} />
        <AnalyticsSection apiBase={API_BASE} />
      </main>
      <SiteFooter />
    </div>
  );
};

export default App;

