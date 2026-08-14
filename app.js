const GAME_SECONDS = 180;
const TARGET_SCENES = 3;
const MAX_SKIPS = 1;

let deck = [];
let currentItem = null;
let correctCount = 0;
let skipsLeft = MAX_SKIPS;
let timer = null;
let secondsLeft = GAME_SECONDS;

const screens = {
  start: document.getElementById("screen-start"),
  reveal: document.getElementById("screen-reveal"),
  end: document.getElementById("screen-end"),
};

function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.add("hidden"));
  screens[name].classList.remove("hidden");
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function updateHud() {
  document.getElementById("progress").textContent = `Acertos: ${correctCount}/${TARGET_SCENES}`;
  document.getElementById("hud-skip").textContent = `⏭️ ${skipsLeft}`;
  document.getElementById("btn-skip").disabled = skipsLeft <= 0;
}

function nextItem() {
  if (deck.length === 0) deck = shuffle(ITEMS);
  currentItem = deck.pop();

  updateHud();
  document.getElementById("item-text").textContent = currentItem;
  document.getElementById("item-text").classList.add("hidden");
  document.getElementById("btn-reveal").classList.remove("hidden");
  document.getElementById("actions").classList.add("hidden");

  showScreen("reveal");
}

function revealItem() {
  document.getElementById("item-text").classList.remove("hidden");
  document.getElementById("btn-reveal").classList.add("hidden");
  document.getElementById("actions").classList.remove("hidden");
}

function startTimer() {
  clearInterval(timer);
  const t = document.getElementById("timer");
  t.textContent = secondsLeft;
  timer = setInterval(() => {
    secondsLeft--;
    t.textContent = secondsLeft;
    if (secondsLeft <= 30) t.classList.add("low");
    if (secondsLeft <= 0) {
      clearInterval(timer);
      endGame(false);
    }
  }, 1000);
}

function markCorrect() {
  correctCount++;
  if (correctCount >= TARGET_SCENES) {
    endGame(true);
  } else {
    nextItem();
  }
}

function skip() {
  if (skipsLeft <= 0) return;
  skipsLeft--;
  nextItem();
}

function endGame(won) {
  clearInterval(timer);
  document.getElementById("end-title").textContent = won ? "Vitória! 🎉" : "Tempo esgotado ⏱️";
  document.getElementById("end-score").textContent = `Vocês acertaram ${correctCount} de ${TARGET_SCENES} cenas!`;
  showScreen("end");
}

function restart() {
  deck = shuffle(ITEMS);
  correctCount = 0;
  skipsLeft = MAX_SKIPS;
  secondsLeft = GAME_SECONDS;
  document.getElementById("timer").classList.remove("low");
  nextItem();
  startTimer();
}

document.getElementById("btn-start").addEventListener("click", restart);
document.getElementById("btn-reveal").addEventListener("click", revealItem);
document.getElementById("btn-correct").addEventListener("click", markCorrect);
document.getElementById("btn-skip").addEventListener("click", skip);
document.getElementById("btn-restart").addEventListener("click", restart);
