const quotes = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing fast is a superpower in disguise.",
  "Code is like humor. When you have to explain it, it’s bad.",
  "Debugging is like being the detective in a crime movie.",
  "Creativity is intelligence having fun."
];

let startTime, timer, timeLeft = 30, isStarted = false;

function getRandomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

function startTest() {
  const quote = getRandomQuote();
  document.getElementById("quote").textContent = quote;
  const input = document.getElementById("input");
  input.value = "";
  input.focus();
  document.getElementById("result").textContent = "";
  startTime = new Date().getTime();
  isStarted = true;
  startCountdown();

  input.addEventListener("input", () => {
    if (!isStarted) return;
    if (input.value === quote) {
      clearInterval(timer);
      endTest();
    }
  });
}

function startCountdown() {
  timeLeft = 30;
  document.getElementById("timer").textContent = `Time: ${timeLeft}s`;
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      endTest();
    }
  }, 1000);
}

function endTest() {
  const quote = document.getElementById("quote").textContent;
  const typed = document.getElementById("input").value;
  const endTime = new Date().getTime();
  const timeTaken = (endTime - startTime) / 1000;
  const words = quote.split(" ").length;
  const wpm = Math.round((words / timeTaken) * 60);
  const accuracy = calculateAccuracy(typed, quote);

  document.getElementById("result").textContent = `Speed: ${wpm} WPM | Accuracy: ${accuracy}%`;
  gsap.from("#result", { scale: 0.8, opacity: 0, duration: 0.5, ease: "bounce" });
  saveHighScore(wpm);
  showHighScore();
  isStarted = false;
}

function calculateAccuracy(typed, quote) {
  let correct = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === quote[i]) correct++;
  }
  return Math.round((correct / quote.length) * 100);
}

function saveHighScore(wpm) {
  const best = localStorage.getItem("bestWPM") || 0;
  if (wpm > best) {
    localStorage.setItem("bestWPM", wpm);
    alert("🎉 New High Score!");
  }
}

function showHighScore() {
  const best = localStorage.getItem("bestWPM") || 0;
  document.getElementById("highscore").textContent = `Best WPM: ${best}`;
}

