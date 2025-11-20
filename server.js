const express = require("express");
const cors = require("cors");
const { nanoid } = require("nanoid");

const { seedSummaries, seedDoubts, analyticsSnapshot } = require("./data/sampleData");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const summaries = [...seedSummaries];
const doubts = [...seedDoubts];

const understandingCounts = {
  understood: analyticsSnapshot.understood,
  not_understood: analyticsSnapshot.notUnderstood,
  doubt: analyticsSnapshot.doubts,
};

const validateFields = (fields, body) => {
  const missing = fields.filter((field) => !body[field] || body[field].length === 0);
  return missing;
};

const buildAnalytics = () => {
  const total = understandingCounts.understood + understandingCounts.not_understood + understandingCounts.doubt || 100;
  return {
    period: "Last 7 Days",
    totals: {
      understood: understandingCounts.understood,
      notUnderstood: understandingCounts.not_understood,
      doubts: understandingCounts.doubt,
    },
    percentages: {
      understood: Math.round((understandingCounts.understood / total) * 100),
      notUnderstood: Math.round((understandingCounts.not_understood / total) * 100),
      doubts: Math.round((understandingCounts.doubt / total) * 100),
    },
    deltas: analyticsSnapshot.delta,
    topTopics: analyticsSnapshot.topTopics,
    recentProblems: doubts
      .slice()
      .reverse()
      .slice(0, 4)
      .map((entry) => ({
        studentName: entry.studentName,
        topic: entry.topic,
        problem: entry.problem,
        createdAt: entry.createdAt,
      })),
  };
};

const craftAiSupport = ({ topic, problem }) => {
  return {
    shortExplanation:
      topic && topic.toLowerCase().includes("loop")
        ? "Use a 'for' loop when you know the number of iterations. Use a 'while' loop when the number depends on a condition."
        : "Try breaking the concept into concrete steps and relate it to a real-world metaphor. Revisit earlier fundamentals if a step feels unclear.",
    practiceQuestion:
      topic && topic.toLowerCase().includes("loop")
        ? "Which loop would you use to process input lines until the user types 'quit'?"
        : `Explain ${topic || "this topic"} to a classmate using one paragraph.`,
    codeExample:
      topic && topic.toLowerCase().includes("python")
        ? `for i in range(3):
    print("Repetition builds mastery")`
        : null,
    suggestedResources: [
      {
        label: `Review: ${topic || "Core Concept"}`,
        url: "https://www.khanacademy.org",
      },
      {
        label: "Ask AI follow-up",
        url: "#",
      },
    ],
    problem,
  };
};

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.get("/api/summaries", (req, res) => {
  res.json({ data: summaries });
});

app.post("/api/summaries", (req, res) => {
  const required = ["topicTitle", "description"];
  const missing = validateFields(required, req.body);

  if (missing.length) {
    return res.status(400).json({ error: `Missing fields: ${missing.join(", ")}` });
  }

  const newSummary = {
    id: `sum_${nanoid(8)}`,
    topicTitle: req.body.topicTitle,
    subtopics: req.body.subtopics || [],
    description: req.body.description,
    attachments: req.body.attachments || [],
    createdAt: new Date().toISOString(),
  };

  summaries.push(newSummary);
  understandingCounts.understood += 1;

  res.status(201).json({ data: newSummary, message: "Summary captured" });
});

app.get("/api/doubts", (req, res) => {
  res.json({ data: doubts });
});

app.post("/api/doubts", (req, res) => {
  const required = ["studentName", "topic", "problem"];
  const missing = validateFields(required, req.body);

  if (missing.length) {
    return res.status(400).json({ error: `Missing fields: ${missing.join(", ")}` });
  }

  const newDoubt = {
    id: `doubt_${nanoid(8)}`,
    studentName: req.body.studentName,
    topic: req.body.topic,
    problem: req.body.problem,
    understandingStatus: req.body.understandingStatus || "doubt",
    createdAt: new Date().toISOString(),
  };

  doubts.push(newDoubt);
  understandingCounts.doubt += 1;

  res.status(201).json({
    data: newDoubt,
    aiSupport: craftAiSupport(newDoubt),
    message: "Doubt submitted",
  });
});

app.get("/api/analytics", (req, res) => {
  res.json({ data: buildAnalytics() });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Clarity backend running on http://localhost:${PORT}`);
});

