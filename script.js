const siteName = "Bible 911";

const questions = [
  "How do I pray?",
  "Who was Jesus?",
  "Where do I start reading the Bible?",
];

console.log(questions.length);
console.log(questions[0]);
console.log(questions[questions.length - 1]);

questions.push("Why does God allow suffering?");
console.log(formatQuestionCount(questions.length));

for (const question of questions) {
  console.log(question);
}

function getDepthLabel(minutes) {
  if (minutes <= 5) {
    return "Quick answer";
  } else if (minutes <= 30) {
    return "Standard answer";
  } else {
    return "Deep dive";
  }
}

console.log(getDepthLabel(5));
console.log(getDepthLabel(20));
console.log(getDepthLabel(120));

function formatQuestionCount(count) {
  const label = count === 1 ? "question" : "questions";
  return `${count} ${label}`;
}

console.log(formatQuestionCount(1));
console.log(formatQuestionCount(3));
