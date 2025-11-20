const { nanoid } = require("nanoid");

const seedSummaries = [
  {
    id: `sum_${nanoid(8)}`,
    topicTitle: "Introduction to Photosynthesis",
    subtopics: ["Chlorophyll", "Light-dependent reactions"],
    description:
      "Covered the role of chlorophyll, how plants convert light energy into chemical energy, and discussed the Calvin cycle at a high level.",
    attachments: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
];

const seedDoubts = [
  {
    id: `doubt_${nanoid(8)}`,
    studentName: "Alex Johnson",
    topic: "Algebra",
    problem: "I don't understand how to factor quadratic equations.",
    understandingStatus: "not_understood",
    createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
  },
  {
    id: `doubt_${nanoid(8)}`,
    studentName: "Mia Williams",
    topic: "Calculus",
    problem: "What is the difference between derivative and integral?",
    understandingStatus: "doubt",
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    id: `doubt_${nanoid(8)}`,
    studentName: "Benjamin Lee",
    topic: "Algebra",
    problem: "Why do we use variables in math?",
    understandingStatus: "doubt",
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
  {
    id: `doubt_${nanoid(8)}`,
    studentName: "Chloe Garcia",
    topic: "Geometry",
    problem: "I'm confused about the Pythagorean theorem.",
    understandingStatus: "not_understood",
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
];

const analyticsSnapshot = {
  understood: 78,
  notUnderstood: 15,
  doubts: 7,
  delta: {
    understood: 5,
    notUnderstood: -2,
    doubts: 1,
  },
  topTopics: [
    { topic: "Algebra", percentage: 75 },
    { topic: "Calculus", percentage: 50 },
    { topic: "Geometry", percentage: 30 },
    { topic: "Trigonometry", percentage: 20 },
  ],
};

module.exports = {
  seedSummaries,
  seedDoubts,
  analyticsSnapshot,
};

