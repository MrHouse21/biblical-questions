const siteName = "Bible 911";
const depthMinutes = 20;

let questions = 3;

if (depthMinutes <= 5) {
  console.log("Quick answer");
} else if (depthMinutes <= 30) {
  console.log("Standard answer");
} else {
  console.log("Deep dive");
}

const label = questions === 1 ? "question" : "questions";
console.log(`${questions} ${label}`);
