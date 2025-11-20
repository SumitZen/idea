type OverviewSectionProps = {
  onNavigate: (target: string) => void;
};

const OverviewSection = ({ onNavigate }: OverviewSectionProps) => (
  <section id="overview" className="flex flex-col items-center px-4 pt-12 pb-8 text-center">
    <h1 className="text-4xl font-bold leading-tight tracking-tight max-w-2xl text-content-light dark:text-content-dark">
      Fixing the Classroom Understanding Gap
    </h1>
    <p className="pt-4 pb-8 text-base text-content-light/80 dark:text-content-dark/80 max-w-2xl">
      Bridging the communication divide between students and teachers with AI-powered insights and real-time feedback.
    </p>
    <div className="flex w-full max-w-xl flex-col items-stretch gap-3 sm:flex-row">
      <button
        type="button"
        className="flex h-14 flex-1 items-center justify-center rounded-xl bg-primary px-5 text-base font-bold text-white shadow-sm transition-transform active:scale-95"
        onClick={() => onNavigate('#teacher-panel')}
      >
        I am a Teacher
      </button>
      <button
        type="button"
        className="flex h-14 flex-1 items-center justify-center rounded-xl bg-primary/20 px-5 text-base font-bold text-primary shadow-sm transition-transform active:scale-95 dark:bg-primary/30 dark:text-white"
        onClick={() => onNavigate('#student-feedback')}
      >
        I am a Student
      </button>
    </div>
  </section>
);

export default OverviewSection;

