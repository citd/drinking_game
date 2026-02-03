const addBtn = document.getElementById("addBtn");
const resetBtn = document.getElementById("resetBtn");
const newRoundBtn = document.getElementById("newRoundBtn");
const nextBtn = document.getElementById("nextBtn");
const action = document.getElementById("action");
const player = document.getElementById("player");
const result = document.getElementById("result");
const cardsContainer = document.getElementById("cardsContainer");

let turnCounter = 0;
let currentDares = [];
let cardsRevealed = false;

const daresDatabase = [
  "Take a Shot",
  "Choose one person to take a shot",
  "The person next to you takes a shot",
  "Everybody takes a shot",
  "The first person to laugh takes two shots",
  "Finish your drink",
  "Take 2 shots",
  "Make a rule that everyone must follow",
  "Waterfall - everyone drinks until you stop",
  // "Never Have I Ever - you start",
  "Give 2 shots to any player",
  "Take a shot with your non-dominant hand",
  "Everyone takes a sip",
  "Last person to raise their hand drinks",
  "Tell a joke - if no one laughs, take 2 shots",
  "Swap drinks with someone",
  // "Categories - you choose the category",
  "Rhyme game - say a word, others rhyme",
  "Make someone do a dance",
  // "Truth or Dare - you ask someone",
  "Take a shot blindfolded",
  "Call any colleague and sing happy birthday",
  "Arm wrestle loser drinks",
  "Do 5 push-ups or drink",
  // "Share an embarrassing story or drink",
  "Last person to touch the floor drinks",
  "Give a compliment to everyone or drink",
  "Take a shot with no hands",
  "Everyone drinks except you",
  "Rock paper scissors – loser drinks",
  "Make a funny face – first to laugh drinks",
  "Take a sip from everyone's drink",
  "Spell your name backwards or drink",
  "Take a shot standing on one foot",
  "Toast the group and drink",
  "Make up a new rule",
  "Finish your drink and the group chooses your next one",
  "Everyone drinks if you drink",
  "You and the person to your right drink",
  "You and the person to your left drink",
  "Drink if you’re single",
  "Drink if you’re taken",
  "Choose someone to finish their drink",
  "Everyone cheers and takes a sip",
  "Hand Stack Panic: Everyone stacks hands fast. Last hand takes a shot",
  "Endless Cheers: Start cheering. First to stop drinks",
  "Touch Something Blue: first 3 people are safe, the rest must take shots",
  "Roast yourself. The first person to laugh takes a shot",
  "Play Simon Says: Firts loser takes a shot",
  "One-Word Story: Build a story one word at a time. Anyone who breaks flow drinks",
  "Mute: If you say a word for the next 30 minutes, you take 3 shots",
];

const playersList = [];

initializeCards();

addBtn.onclick = function () {
  const playerName = window.prompt("What is your name?");
  if (playerName && playerName.trim() !== "") {
    playersList.push(playerName.trim());
    if (playersList.length === 1) {
      player.textContent = playersList[0];
    }
    alert(`${playerName} added! Total players: ${playersList.length}`);
  }
};

newRoundBtn.onclick = function () {
  if (playersList.length === 0) {
    alert("Please add players first!");
    return;
  }
  resetCards();
  cardsRevealed = false;
  action.textContent = `${player.textContent}, choose a card!`;
  result.innerHTML = "";
  newRoundBtn.disabled = false;
  nextBtn.disabled = false;
};

nextBtn.onclick = function () {
  if (playersList.length === 0) {
    alert("Please add players first!");
    return;
  }

  turnCounter++;
  if (turnCounter >= playersList.length) {
    turnCounter = 0;
  }

  player.textContent = playersList[turnCounter];
  resetCards();
  cardsRevealed = false;
  action.textContent = `${player.textContent}, choose a card!`;
  result.innerHTML = "";
  newRoundBtn.disabled = false;
  nextBtn.disabled = false;
};

resetBtn.onclick = function () {
  playersList.length = 0;
  turnCounter = 0;
  player.textContent = "Player 1";
  action.textContent = "Add players and start!";
  result.innerHTML = "";
  resetCards();
  cardsRevealed = false;
  alert("Game reset! Add players to start.");
};

function initializeCards() {
  cardsContainer.innerHTML = "";

  for (let i = 0; i < 3; i++) {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.index = i;

    const cardInner = document.createElement("div");
    cardInner.className = "card-inner";

    const cardFront = document.createElement("div");
    cardFront.className = "card-front";

    const cardNumber = document.createElement("div");
    cardNumber.className = "card-number";
    cardNumber.textContent = `Card ${i + 1}`;
    cardFront.appendChild(cardNumber);

    const cardBack = document.createElement("div");
    cardBack.className = "card-back";

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    card.appendChild(cardInner);

    card.addEventListener("click", () => selectCard(i));

    cardsContainer.appendChild(card);
  }

  selectRandomDares();
}

function selectCard(cardIndex) {
  if (cardsRevealed || playersList.length === 0) return;

  const card = document.querySelector(`.card[data-index="${cardIndex}"]`);
  const cardBack = card.querySelector(".card-back");

  card.classList.add("flipped");

  const dare = currentDares[cardIndex];
  cardBack.textContent = dare;

  result.innerHTML = `<div class="result-text">${dare}</div>`;

  cardsRevealed = true;
  action.textContent = "Perform the dare!";

  newRoundBtn.disabled = true;
}

function selectRandomDares() {
  currentDares = [];
  const shuffled = [...daresDatabase].sort(() => 0.5 - Math.random());

  for (let i = 0; i < 3; i++) {
    currentDares.push(shuffled[i]);
  }

  const cardBacks = document.querySelectorAll(".card-back");
  cardBacks.forEach((cardBack, index) => {
    cardBack.textContent = currentDares[index];
  });
}

function resetCards() {
  document.querySelectorAll(".card").forEach((card) => {
    card.classList.remove("flipped");
  });

  selectRandomDares();

  document.querySelectorAll(".card-back").forEach((cardBack) => {
    cardBack.textContent = "";
  });
}
