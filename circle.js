// Завдання 1: Клас "Коло"
class Circle {
  constructor(radius) {
    this._radius = radius;
  }

  get radius() {
    return this._radius;
  }

  set radius(value) {
    if (value > 0) this._radius = value;
  }

  get diameter() {
    return this._radius * 2;
  }

  getArea() {
    return Math.PI * this._radius ** 2;
  }

  getCircumference() {
    return 2 * Math.PI * this._radius;
  }
}

document.getElementById("calculate-circle").addEventListener("click", () => {
  const radiusValue = parseFloat(document.getElementById("radius-input").value);
  if (isNaN(radiusValue) || radiusValue <= 0) {
    document.getElementById("circle-info").innerHTML = `<p style="color:red;">Будь ласка, введіть додатне число.</p>`;
    return;
  }

  const circle = new Circle(radiusValue);
  document.getElementById("circle-info").innerHTML = `
    <p>Радіус: ${circle.radius}</p>
    <p>Діаметр: ${circle.diameter}</p>
    <p>Площа: ${circle.getArea().toFixed(2)}</p>
    <p>Довжина кола: ${circle.getCircumference().toFixed(2)}</p>
  `;
});