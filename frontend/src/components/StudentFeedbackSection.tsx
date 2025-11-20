import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';

type Understanding = 'understood' | 'not_understood' | 'doubt';

type AiSupport = {
  shortExplanation: string;
  practiceQuestion: string;
  codeExample?: string | null;
  suggestedResources?: { label: string; url: string }[];
};

type Feedback = {
  type: 'success' | 'error';
  message: string;
} | null;

const defaultAiSupport: AiSupport = {
  shortExplanation:
    "A 'for' loop is used when you know how many times you want to loop (e.g., through a list). A 'while' loop is used when you want to loop until a certain condition becomes false.",
  practiceQuestion: 'Which loop would be best to read lines from a file until you find a specific word?',
  codeExample: `for i in range(5):
  print("Hello")

count = 0
while count < 5:
  print("World")
  count += 1`,
  suggestedResources: [
    {
      label: 'Watch: For vs. While Loops in Python (Video)',
      url: '#',
    },
  ],
};

const understandingOptions: { value: Understanding; label: string; icon: string; accent: string }[] = [
  { value: 'understood', label: 'Understood', icon: 'task_alt', accent: 'text-green-500' },
  { value: 'not_understood', label: 'Not Understood', icon: 'error', accent: 'text-orange-500' },
  { value: 'doubt', label: 'I Have Doubts', icon: 'help', accent: 'text-primary' },
];

type StudentFeedbackSectionProps = {
  apiBase: string;
};

const StudentFeedbackSection = ({ apiBase }: StudentFeedbackSectionProps) => {
  const [understanding, setUnderstanding] = useState<Understanding>('doubt');
  const [doubtText, setDoubtText] = useState('');
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiSupport, setAiSupport] = useState<AiSupport>(defaultAiSupport);

  const todaysLessonTopic = 'Introduction to Python';
  const studentName = 'Alex Johnson';

  const resourceList = useMemo(
    () =>
      (aiSupport.suggestedResources?.length ? aiSupport.suggestedResources : [{ label: 'Review today\'s material', url: '#' }]).map(
        (resource) => ({ ...resource, id: resource.url + resource.label }),
      ),
    [aiSupport.suggestedResources],
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    if (!doubtText.trim()) {
      setFeedback({ type: 'error', message: 'Please describe your doubt before submitting.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${apiBase}/api/doubts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName,
          topic: todaysLessonTopic,
          problem: doubtText.trim(),
          understandingStatus: understanding,
        }),
      });
      const body = await response.json();
      if (!response.ok) {
        throw new Error(body?.error ?? 'Unable to submit doubt.');
      }

      setFeedback({ type: 'success', message: 'Thanks! Your doubt was sent to the teacher.' });
      setDoubtText('');
      setUnderstanding('doubt');

      if (body.aiSupport) {
        setAiSupport(body.aiSupport);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong.';
      setFeedback({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="student-feedback" className="px-4 py-12">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
        <header className="flex items-center justify-between border-b border-gray-200 pb-4 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div
              className="size-10 rounded-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCfbxAQf_ZkdTosmr6V3SBKTSzdCtkm_TXvynzZz1YlR1Xga_t4-7vpwOQlvqoSfclge3fkV_0hs8JZHiK3OeM04NUEdYs4N-AWEEhhyMMo7Fmilwv0z_Shxv4KI8sQcazv_zTbVLIYhuVhQxvYpNvX_FFNu-3VzVz_mA9tqNzfW8eMy6iMtY7fQi93WxQ3BNUOEcq8KLJ_u5NyBUuk-l_WryH0uwsUVAE3FVe67BpOj6yADH-xRkgjsRHwSpZgWNtWpoF8Oxd77fk')",
              }}
            />
            <h2 className="text-lg font-bold text-[#333333] dark:text-gray-100">Hi, Alex!</h2>
          </div>
          <a className="text-sm font-medium text-primary hover:underline" href="#">
            Student Dashboard
          </a>
        </header>

        <section className="rounded-xl bg-background-light p-5 dark:bg-gray-800/50">
          <h3 className="text-lg font-bold text-[#333333] dark:text-gray-100">Today&apos;s Lesson</h3>
          <p className="pt-3 text-base font-semibold text-primary">{todaysLessonTopic}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#888888] dark:text-gray-400">
            <li>Variables and Data Types</li>
            <li>Basic Operators</li>
            <li>Control Flow (If-Else)</li>
          </ul>
        </section>

        <section>
          <p className="pb-3 text-base font-medium text-[#333333] dark:text-gray-200">How are you feeling about this topic?</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {understandingOptions.map((option) => {
              const isActive = understanding === option.value;
              return (
                <button
                  type="button"
                  key={option.value}
                  className={`understanding-option flex flex-col items-center gap-2 rounded-xl bg-white p-4 shadow-sm hover:bg-primary/10 dark:bg-gray-800/50 dark:hover:bg-primary/20 ${
                    isActive ? 'bg-primary/10 ring-2 ring-primary dark:bg-primary/20 text-primary' : ''
                  }`}
                  onClick={() => setUnderstanding(option.value)}
                >
                  <span className={`material-symbols-outlined text-3xl ${option.accent}`}>{option.icon}</span>
                  <span className={`text-base font-bold ${isActive ? 'text-primary' : ''}`}>{option.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        <form className="rounded-xl bg-background-light p-5 dark:bg-gray-800/50" onSubmit={handleSubmit}>
          <label className="flex flex-col">
            <span className="pb-2 text-base font-medium text-[#333333] dark:text-gray-100">Describe your doubt…</span>
            <textarea
              name="problem"
              required
              value={doubtText}
              onChange={(event) => setDoubtText(event.target.value)}
              className="min-h-32 rounded-lg border border-gray-300 bg-background-light p-3 text-base text-[#333333] focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-200"
              placeholder="e.g., I don't understand when to use a 'for' loop versus a 'while' loop."
            />
          </label>
          <button
            type="submit"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-base font-bold text-white hover:bg-primary/90 disabled:opacity-60"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="material-symbols-outlined animate-spin text-white">progress_activity</span>
            ) : (
              <span className="material-symbols-outlined">send</span>
            )}
            <span>{isSubmitting ? 'Sending...' : 'Submit Doubt'}</span>
          </button>
          {feedback && (
            <div
              className={`mt-3 rounded-lg border px-4 py-3 text-sm ${
                feedback.type === 'success'
                  ? 'border-green-500/40 bg-green-500/10 text-green-700 dark:text-green-300'
                  : 'border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300'
              }`}
            >
              {feedback.message}
            </div>
          )}
        </form>

        <section className="rounded-xl bg-background-light p-5 dark:bg-gray-800/50">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-2xl text-primary">smart_toy</span>
            <h3 className="text-lg font-bold text-[#333333] dark:text-gray-100">Let&apos;s Clear That Up!</h3>
          </div>
          <div className="mt-4 space-y-5 text-sm text-[#888888] dark:text-gray-400">
            <div>
              <h4 className="font-semibold text-[#333333] dark:text-gray-200">Short Explanation</h4>
              <p className="mt-1">{aiSupport.shortExplanation}</p>
            </div>
            {aiSupport.codeExample ? (
              <div>
                <h4 className="font-semibold text-[#333333] dark:text-gray-200">Example Code</h4>
                <pre className="mt-2 overflow-x-auto rounded-lg bg-gray-100 p-3 text-[#333333] dark:bg-gray-900 dark:text-gray-300">
                  <code>{aiSupport.codeExample}</code>
                </pre>
              </div>
            ) : null}
            <div>
              <h4 className="font-semibold text-[#333333] dark:text-gray-200">Practice Question</h4>
              <p className="mt-1">{aiSupport.practiceQuestion}</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#333333] dark:text-gray-200">Further Resources</h4>
              <div className="mt-2 flex flex-col gap-2">
                {resourceList.map((resource) => (
                  <a key={resource.id} className="flex items-center gap-2 rounded-lg p-2 text-primary hover:bg-primary/10" href={resource.url} target="_blank" rel="noreferrer">
                    <span className="material-symbols-outlined">play_circle</span>
                    {resource.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};

export default StudentFeedbackSection;

