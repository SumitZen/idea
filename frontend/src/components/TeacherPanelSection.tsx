import { useState } from 'react';
import type { FormEvent } from 'react';

type Feedback = {
  type: 'success' | 'error';
  message: string;
} | null;

const defaultSubtopics = ['Chlorophyll', 'Light-dependent reactions'];

type TeacherPanelSectionProps = {
  apiBase: string;
};

const TeacherPanelSection = ({ apiBase }: TeacherPanelSectionProps) => {
  const [topicTitle, setTopicTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subtopics, setSubtopics] = useState<string[]>([...defaultSubtopics]);
  const [subtopicInput, setSubtopicInput] = useState('');
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addSubtopic = () => {
    const trimmed = subtopicInput.trim();
    if (!trimmed || subtopics.includes(trimmed)) return;
    setSubtopics((prev) => [...prev, trimmed]);
    setSubtopicInput('');
  };

  const removeSubtopic = (value: string) => {
    setSubtopics((prev) => prev.filter((item) => item !== value));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    if (!topicTitle.trim() || !description.trim()) {
      setFeedback({ type: 'error', message: 'Please fill in both the topic and description.' });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${apiBase}/api/summaries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicTitle: topicTitle.trim(),
          description: description.trim(),
          subtopics,
          attachments: [],
        }),
      });

      const body = await response.json();
      if (!response.ok) {
        throw new Error(body?.error ?? 'Unable to save summary.');
      }

      setTopicTitle('');
      setDescription('');
      setSubtopics([...defaultSubtopics]);
      setSubtopicInput('');
      setFeedback({ type: 'success', message: 'Summary submitted successfully!' });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong.';
      setFeedback({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="teacher-panel" className="bg-background-light/50 dark:bg-background-dark/70 px-4 py-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 lg:flex-row">
        <aside className="w-full rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-background-dark lg:w-64">
          <div className="flex items-center gap-2 pb-6">
            <span className="material-symbols-outlined text-primary text-3xl">school</span>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200">Clarity AI</h3>
          </div>
          <ul className="flex flex-col gap-2">
            <li className="flex h-12 items-center gap-4 rounded-lg px-4 text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined">home</span>
              <p className="font-medium">Home</p>
            </li>
            <li className="flex h-12 items-center gap-4 rounded-lg bg-primary/10 px-4 font-bold text-primary dark:text-primary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                add_circle
              </span>
              <p>Add Summary</p>
            </li>
            <li className="flex h-12 items-center gap-4 rounded-lg px-4 text-slate-600 dark:text-slate-400">
              <span className="material-symbols-outlined">pie_chart</span>
              <p>View Analytics</p>
            </li>
          </ul>
          <div className="mt-8 flex h-12 items-center gap-4 rounded-lg px-4 text-slate-600 dark:text-slate-400">
            <span className="material-symbols-outlined">logout</span>
            <p>Logout</p>
          </div>
        </aside>

        <div className="flex-1 rounded-xl bg-white p-6 shadow-sm dark:bg-slate-900">
          <h2 className="text-[28px] font-bold text-slate-800 dark:text-slate-200">Add Today&apos;s Lesson Summary</h2>
          <form className="mt-6 flex flex-col gap-6" onSubmit={handleSubmit}>
            <label className="flex flex-col">
              <span className="pb-2 text-base font-medium text-slate-800 dark:text-slate-200">Topic Title</span>
              <input
                name="topicTitle"
                required
                value={topicTitle}
                onChange={(event) => setTopicTitle(event.target.value)}
                className="form-input h-14 rounded-lg border border-slate-300 bg-background-light p-4 text-base text-slate-800 focus:ring-2 focus:ring-primary/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                placeholder="e.g., Introduction to Photosynthesis"
              />
            </label>
            <div className="flex flex-col gap-2">
              <span className="text-base font-medium text-slate-800 dark:text-slate-200">Subtopics</span>
              <div className="flex min-h-14 w-full flex-wrap items-center gap-2 rounded-lg border border-slate-300 bg-background-light p-2 dark:border-slate-700 dark:bg-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  {subtopics.map((topic) => (
                    <span key={topic} className="flex h-8 items-center gap-2 rounded-lg bg-primary/20 pl-3 pr-2 text-sm font-medium text-primary dark:bg-primary/30 dark:text-white">
                      <span>{topic}</span>
                      <button type="button" className="text-primary/70 hover:text-primary focus:outline-none" onClick={() => removeSubtopic(topic)}>
                        <span className="material-symbols-outlined text-base">close</span>
                      </button>
                    </span>
                  ))}
                </div>
                <input
                  className="form-input flex-1 border-none bg-transparent p-2 text-slate-800 placeholder:text-slate-400 focus:ring-0 dark:text-slate-200 dark:placeholder:text-slate-500"
                  placeholder="Add a subtopic and press Enter..."
                  value={subtopicInput}
                  onChange={(event) => setSubtopicInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      addSubtopic();
                    }
                  }}
                />
              </div>
            </div>
            <label className="flex flex-col">
              <span className="pb-2 text-base font-medium text-slate-800 dark:text-slate-200">Description</span>
              <textarea
                name="description"
                required
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className="min-h-36 rounded-lg border border-slate-300 bg-background-light p-4 text-base text-slate-800 focus:ring-2 focus:ring-primary/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                placeholder="Provide a detailed summary of the lesson, key takeaways, and any important concepts covered."
              />
            </label>
            <div className="flex flex-col gap-2">
              <span className="text-base font-medium text-slate-800 dark:text-slate-200">Upload File/Image (Optional)</span>
              <label
                htmlFor="dropzone-file"
                className="flex h-32 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-background-light text-center hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700/50"
              >
                <span className="material-symbols-outlined text-3xl text-slate-500 dark:text-slate-400">upload_file</span>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  <strong>Click to upload</strong> or drag and drop
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">PNG, JPG, PDF (MAX. 5MB)</p>
                <input id="dropzone-file" type="file" className="hidden" />
              </label>
            </div>
            <button
              type="submit"
              className="mt-4 flex items-center gap-2 self-start rounded-lg bg-primary px-8 py-3.5 text-base font-bold text-white shadow-sm hover:bg-primary/90 focus:ring-2 focus:ring-primary/70 disabled:opacity-60"
              disabled={isSubmitting}
            >
              {isSubmitting && <span className="material-symbols-outlined animate-spin text-base">progress_activity</span>}
              Submit Summary
            </button>
            {feedback && (
              <div
                className={`mt-1 rounded-lg border px-4 py-3 text-sm ${
                  feedback.type === 'success'
                    ? 'border-green-500/40 bg-green-500/10 text-green-700 dark:text-green-300'
                    : 'border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300'
                }`}
              >
                {feedback.message}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default TeacherPanelSection;

