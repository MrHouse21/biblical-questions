const siteName = "Bible 911";

let questions = 3;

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
