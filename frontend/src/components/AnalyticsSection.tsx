import { Fragment, useEffect, useState } from 'react';

type AnalyticsTopic = {
  topic: string;
  percentage: number;
};

type RecentProblem = {
  studentName: string;
  topic: string;
  problem: string;
  createdAt?: string;
};

type AnalyticsPayload = {
  period: string;
  totals: {
    understood: number;
    notUnderstood: number;
    doubts: number;
  };
  percentages: {
    understood: number;
    notUnderstood: number;
    doubts: number;
  };
  deltas: {
    understood: number;
    notUnderstood: number;
    doubts: number;
  };
  topTopics: AnalyticsTopic[];
  recentProblems: RecentProblem[];
};

const fallbackAnalytics: AnalyticsPayload = {
  period: 'Last 7 Days',
  totals: {
    understood: 78,
    notUnderstood: 15,
    doubts: 7,
  },
  percentages: {
    understood: 78,
    notUnderstood: 15,
    doubts: 7,
  },
  deltas: {
    understood: 5,
    notUnderstood: -2,
    doubts: 1,
  },
  topTopics: [
    { topic: 'Algebra', percentage: 75 },
    { topic: 'Calculus', percentage: 50 },
    { topic: 'Geometry', percentage: 30 },
    { topic: 'Trigonometry', percentage: 20 },
  ],
  recentProblems: [
    { studentName: 'Alex Johnson', topic: 'Algebra', problem: "I don't understand how to factor quadratic equations." },
    { studentName: 'Mia Williams', topic: 'Calculus', problem: 'What is the difference between derivative and integral?' },
    { studentName: 'Benjamin Lee', topic: 'Algebra', problem: 'Why do we use variables in math?' },
    { studentName: 'Chloe Garcia', topic: 'Geometry', problem: "I'm confused about the Pythagorean theorem." },
  ],
};

type AnalyticsSectionProps = {
  apiBase: string;
};

const AnalyticsSection = ({ apiBase }: AnalyticsSectionProps) => {
  const [analytics, setAnalytics] = useState<AnalyticsPayload>(fallbackAnalytics);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchAnalytics = async () => {
      try {
        const response = await fetch(`${apiBase}/api/analytics`);
        if (!response.ok) {
          throw new Error('Unable to load analytics');
        }
        const body = await response.json();
        if (body?.data && mounted) {
          setAnalytics(body.data);
        }
      } catch (err) {
        if (mounted) {
          const message = err instanceof Error ? err.message : 'Something went wrong while loading analytics.';
          setError(message);
        }
      }
    };
    fetchAnalytics();
    return () => {
      mounted = false;
    };
  }, [apiBase]);

  const summaryCards = [
    {
      label: 'Students Understood',
      icon: 'sentiment_satisfied',
      accent: 'text-green-500',
      value: analytics.percentages.understood,
      delta: analytics.deltas.understood,
      deltaColor: 'text-green-600 dark:text-green-500',
    },
    {
      label: "Didn't Understand",
      icon: 'sentiment_dissatisfied',
      accent: 'text-red-500',
      value: analytics.percentages.notUnderstood,
      delta: analytics.deltas.notUnderstood,
      deltaColor: 'text-red-500',
    },
    {
      label: 'Doubts Raised',
      icon: 'help_outline',
      accent: 'text-yellow-500',
      value: analytics.percentages.doubts,
      delta: analytics.deltas.doubts,
      deltaColor: 'text-green-600 dark:text-green-500',
    },
  ];

  return (
    <section id="analytics" className="bg-white px-4 py-12 dark:bg-background-dark">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <header className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">menu</span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Class Understanding Overview</h3>
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
            <span className="material-symbols-outlined text-slate-600 dark:text-slate-400">person</span>
          </button>
        </header>

        <div className="flex flex-wrap gap-3">
          <button className="flex h-10 items-center gap-2 rounded-lg bg-primary/20 pl-4 pr-3 text-sm font-semibold text-primary">
            {analytics.period} <span className="material-symbols-outlined text-base">expand_more</span>
          </button>
          <button className="flex h-10 items-center gap-2 rounded-lg bg-slate-100 pl-4 pr-3 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            Last 30 Days <span className="material-symbols-outlined text-base">expand_more</span>
          </button>
          <button className="flex h-10 items-center gap-2 rounded-lg bg-slate-100 pl-4 pr-3 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            All Time <span className="material-symbols-outlined text-base">expand_more</span>
          </button>
        </div>

        {error && (
          <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300">
            {error} (showing cached data)
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {summaryCards.map((card) => (
            <article key={card.label} className="rounded-xl border border-slate-200 bg-background-light p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                <p>{card.label}</p>
                <span className={`material-symbols-outlined ${card.accent}`}>{card.icon}</span>
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">{card.value}%</p>
              <p className={`text-base font-medium ${card.deltaColor}`}>{card.delta >= 0 ? `+${card.delta}%` : `${card.delta}%`}</p>
            </article>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <article className="rounded-xl border border-slate-200 bg-background-light p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 lg:col-span-2">
            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Understanding Distribution</h4>
            <div className="flex min-h-[200px] items-center justify-center">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIpRdpdEyClUDbf7QgTdlj-13iREhtqLfGEse7Wt2QbYjH_UvaPzVfOHqPjiwHD1BsN7ZifrPot3jYRYc5xQazbOq_bPJjJxAke6YFDv45l6ZSyE48mjAfsqVhBTUOkyF9IlvE88uFKgpDNnY0BUoGh32cqS2MfDFa_uS9chxkhtMDXzaRw-lyleT0puOnyUoy9eUUCsWBgPTRmOu7yXZ_fEPHqP-iu_d0DO5emfM4GtE2WzjfzaDaqgBmqnsBZHuCnWagIc42HT0"
                alt="Pie chart showing understanding distribution"
              />
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-primary" />Understood ({analytics.percentages.understood}%)
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />Didn&apos;t ({analytics.percentages.notUnderstood}%)
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-yellow-500" />Doubts ({analytics.percentages.doubts}%)
              </span>
            </div>
          </article>
          <article className="rounded-xl border border-slate-200 bg-background-light p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 lg:col-span-3">
            <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Top Doubt Topics</h4>
            <div className="mt-4 grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-6 text-sm">
              {analytics.topTopics.map((topic) => (
                <Fragment key={topic.topic}>
                  <span className="font-medium text-slate-600 dark:text-slate-400">{topic.topic}</span>
                  <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700">
                    <div className="h-2.5 rounded-full bg-primary" style={{ width: `${topic.percentage}%` }} />
                  </div>
                  <span className="w-10 text-right text-slate-500 dark:text-slate-300">{topic.percentage}%</span>
                </Fragment>
              ))}
            </div>
          </article>
        </div>

        <article className="rounded-xl border border-slate-200 bg-background-light p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
          <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Recent Student Problems</h4>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <tr>
                  <th className="p-3 font-medium">Student Name</th>
                  <th className="p-3 font-medium">Topic</th>
                  <th className="p-3 font-medium">Problem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {analytics.recentProblems.map((problem) => (
                  <tr key={`${problem.studentName}-${problem.topic}-${problem.problem}`} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-3 text-slate-700 dark:text-slate-300">{problem.studentName}</td>
                    <td className="p-3 text-slate-700 dark:text-slate-300">{problem.topic}</td>
                    <td className="p-3 text-slate-500 dark:text-slate-400">{problem.problem}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </div>
    </section>
  );
};

export default AnalyticsSection;

