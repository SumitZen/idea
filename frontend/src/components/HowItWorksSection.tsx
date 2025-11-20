const steps = [
  {
    icon: 'question_answer',
    title: 'Ask & Answer',
    description: 'Students ask questions and provide feedback anonymously. Our AI assists with instant answers.',
  },
  {
    icon: 'insights',
    title: 'Get Insights',
    description: 'AI analyzes feedback patterns to provide teachers with actionable classroom insights.',
  },
  {
    icon: 'auto_graph',
    title: 'Improve Learning',
    description: 'Teachers adapt their methods based on real data, fostering a better learning environment.',
  },
];

const HowItWorksSection = () => (
  <section className="flex flex-col items-center px-4 py-12">
    <h4 className="pb-8 text-sm font-bold uppercase tracking-widest text-primary">How It Works</h4>
    <div className="flex w-full max-w-4xl flex-col gap-8 md:grid md:grid-cols-3 md:gap-6">
      {steps.map((step) => (
        <article key={step.title} className="flex items-start gap-4 rounded-xl bg-white dark:bg-background-dark/70 p-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary dark:bg-primary/30 dark:text-white">
            <span className="material-symbols-outlined">{step.icon}</span>
          </div>
          <div>
            <h3 className="text-lg font-bold">{step.title}</h3>
            <p className="pt-1 text-base text-content-light/80 dark:text-content-dark/80">{step.description}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default HowItWorksSection;

