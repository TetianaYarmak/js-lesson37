// Завдання 2: Клас "Маркер"
class Marker {
  constructor(color, inkPercentage) {
    this.color = color;
    this.inkPercentage = inkPercentage;
    this.printedIndex = 0;
    this.text = "";
  }

  setText(text) {
    this.text = text;
    this.printedIndex = 0;
  }

  printNextChar() {
    if (this.printedIndex >= this.text.length) return false;

    const char = this.text[this.printedIndex];
    const isInkNeeded = char !== " ";

    if (isInkNeeded && this.inkPercentage < 0.5) {
      return false;
    }

    if (isInkNeeded) {
      this.inkPercentage -= 0.5;
      totalInkUsed += 0.5;
    }

    const span = document.createElement("span");
    span.style.color = this.color;
    span.textContent = char;
    document.getElementById("marker-output").appendChild(span);

    this.printedIndex++;
    return true;
  }

  refill(amount) {
    this.inkPercentage = Math.min(100, this.inkPercentage + amount);
  }

  isFinished() {
    return this.printedIndex >= this.text.length;
  }
}

let marker;
let totalInkUsed = 0;

document.getElementById("print-button").addEventListener("click", () => {
  const color = document.getElementById("marker-color").value;
  const ink = parseFloat(document.getElementById("marker-ink").value);
  const text = document.getElementById("marker-text").value;

  totalInkUsed = 0;
  marker = new Marker(color, ink);
  marker.setText(text);

  document.getElementById("marker-output").innerHTML = "";
  document.getElementById("refill-section").style.display = "none";
  document.getElementById("ink-usage").textContent = "";

  printLoop();
});

function printLoop() {
  const interval = setInterval(() => {
    const success = marker.printNextChar();
    if (!success) {
      clearInterval(interval);
      if (!marker.isFinished()) {
        document.getElementById("refill-section").style.display = "block";
      }
    } else if (marker.isFinished()) {
      clearInterval(interval);
      showInkUsage();
    }
  }, 100);
}

document.getElementById("refill-button").addEventListener("click", () => {
  const refillAmount = parseFloat(document.getElementById("refill-amount").value);
  marker.refill(refillAmount);
  document.getElementById("refill-section").style.display = "none";
  printLoop();
});

function showInkUsage() {
  const usedInk = totalInkUsed.toFixed(1);
  document.getElementById("ink-usage").textContent = `Для друку тексту знадобилось ${usedInk} % чорнил`;
}