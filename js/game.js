const symbols = ["🐱", "🐶", "🐼", "🍎", "🍌", "🍓"];
const board = document.getElementById("board");
const pairsText = document.getElementById("pairs");
const attemptsText = document.getElementById("attempts");
const message = document.getElementById("game-message");
const startButton = document.getElementById("start");
const restartButton = document.getElementById("restart");

class MemoryGame {
  constructor() {
    this.deck = [...symbols, ...symbols];
    this.first = -1;
    this.pairs = 0;
    this.attempts = 0;
    this.running = false;
    this.locked = false;
    this.timer = null;
    this.buttons = [];
    this.drawBoard();
  }

  static shuffle(cards) {
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
  }

  start() {
    clearTimeout(this.timer);
    this.deck = MemoryGame.shuffle([...symbols, ...symbols]);
    this.first = -1;
    this.pairs = 0;
    this.attempts = 0;
    this.running = true;
    this.locked = false;
    startButton.disabled = true;
    message.textContent = "Choose two cards.";
    this.updateScore();
    this.drawBoard();
  }

  drawBoard() {
    board.innerHTML = "";
    this.buttons = [];
    for (let i = 0; i < this.deck.length; i++) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "card";
      card.textContent = "?";
      card.setAttribute("aria-label", "Card " + (i + 1) + ", face down");
      card.disabled = !this.running;
      card.addEventListener("click", () => this.flip(i));
      board.appendChild(card);
      this.buttons.push(card);
    }
  }

  updateScore() {
    pairsText.textContent = this.pairs + " / " + symbols.length;
    attemptsText.textContent = this.attempts;
  }

  flip(index) {
    const card = this.buttons[index];
    if (!this.running || this.locked || card.disabled) return;

    card.textContent = this.deck[index];
    card.setAttribute(
      "aria-label",
      "Card " + (index + 1) + ": " + this.deck[index],
    );
    card.classList.add("flipped");
    card.disabled = true;

    if (this.first === -1) {
      this.first = index;
      return;
    }

    const first = this.first;
    this.first = -1;
    this.attempts++;

    if (this.deck[first] === this.deck[index]) {
      this.buttons[first].classList.add("matched");
      card.classList.add("matched");
      this.pairs++;
      message.textContent = "Match found!";
      if (this.pairs === symbols.length) {
        this.running = false;
        startButton.disabled = false;
        message.textContent =
          "You win! All pairs matched in " + this.attempts + " attempts.";
      }
    } else {
      this.locked = true;
      message.textContent = "Not a match. Try again!";
      this.timer = setTimeout(() => {
        this.hide(first);
        this.hide(index);
        this.locked = false;
      }, 900);
    }
    this.updateScore();
  }

  hide(index) {
    const card = this.buttons[index];
    card.textContent = "?";
    card.classList.remove("flipped");
    card.disabled = false;
    card.setAttribute("aria-label", "Card " + (index + 1) + ", face down");
  }
}

const game = new MemoryGame();
startButton.addEventListener("click", () => game.start());
restartButton.addEventListener("click", () => game.start());
