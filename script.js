const siteName = "Bible 911";

const questions = [
  {
    title: "Who was Jesus?",
    slug: "who-was-jesus",
    tags: ["jesus", "gospel"],
    answers: {
      quick: { minutes: 5, text: "..." },
      standard: { minutes: 20, text: "..." },
      deep: { minutes: 120, text: "..." },
    },
  },
  {
    title: "How do I pray?",
    slug: "how-do-i-pray",
    tags: ["prayer", "beginner"],
    answers: {
      quick: { minutes: 5, text: "..." },
      standard: { minutes: 20, text: "..." },
      deep: { minutes: 120, text: "..." },
    },
  },
  {
    title: "Where do I start reading the Bible?",
    slug: "start-reading-the-bible",
    tags: ["bible", "beginner"],
    answers: {
      quick: { minutes: 5, text: "..." },
      standard: { minutes: 20, text: "..." },
      deep: { minutes: 120, text: "..." },
    },
  },
];

for (const question of questions) {
  console.log(
    `${question.title} — quick: ${question.answers.quick.minutes} min`,
  );
}
console.log(formatQuestionCount(questions.length));

function getDepthLabel(minutes) {
  if (minutes <= 5) {
    return "Quick answer";
  } else if (minutes <= 30) {
    return "Standard answer";
  } else {
    return "Deep dive";
  }
}

function formatQuestionCount(count) {
  const label = count === 1 ? "question" : "questions";
  return `${count} ${label}`;
}

const titles = questions.map((q) => q.title);
console.log(titles);

const beginnerQuestions = questions.filter((q) => q.tags.includes("beginner"));
console.log(beginnerQuestions.length);

const jesusQuestion = questions.find((q) => q.slug === "who-was-jesus");
console.log(jesusQuestion.title);
