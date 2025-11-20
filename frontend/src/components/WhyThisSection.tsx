const benefits = [
  {
    icon: 'record_voice_over',
    title: 'Real Student Feedback',
    description: 'Empower students to share honest thoughts and questions without fear, creating a direct line of communication.',
  },
  {
    icon: 'smart_toy',
    title: 'AI Doubt Solver',
    description: 'Intelligent AI provides instant, 24/7 support for student questions, reinforcing learning outside of lecture time.',
  },
  {
    icon: 'bar_chart_4_bars',
    title: 'Instant Teacher Insights',
    description: 'Receive summarized, easy-to-understand analytics on class sentiment and common points of confusion.',
  },
];

const WhyThisSection = () => (
  <section className="flex flex-col items-center bg-white dark:bg-background-dark px-4 py-12">
    <h4 className="pb-8 text-sm font-bold uppercase tracking-widest text-primary">Why This Platform</h4>
    <div className="grid w-full max-w-5xl gap-6 md:grid-cols-3">
      {benefits.map((benefit) => (
        <article key={benefit.title} className="rounded-xl bg-background-light p-6 shadow-sm dark:bg-content-light/10">
          <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-primary/20 text-primary dark:bg-primary/30 dark:text-white">
            <span className="material-symbols-outlined">{benefit.icon}</span>
          </div>
          <h3 className="text-lg font-bold text-content-light dark:text-content-dark">{benefit.title}</h3>
          <p className="pt-1 text-base text-content-light/80 dark:text-content-dark/80">{benefit.description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default WhyThisSection;

