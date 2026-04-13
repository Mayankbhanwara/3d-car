// This file powers `boot.html` interactions (search + price filter).
// The page embeds Sketchfab models via iframes directly (no Sketchfab JS API required).

function searchCar() {
  const inputEl = document.getElementById("searchBox");
  const input = (inputEl?.value || "").toLowerCase().trim();
  const cars = document.querySelectorAll(".car-card");

  cars.forEach((car) => {
    const carName = (car.getAttribute("data-car-name") || "").toLowerCase();
    const matches = !input || carName.includes(input);
    car.style.display = matches ? "" : "none";
  });
}

function applyPriceFilter() {
  const checked = document.querySelector("input[name='priceRange']:checked");
  if (!checked) return;

  const selectedRange = checked.value;
  const [min, max] = selectedRange.split("-").map(Number);
  const cars = document.querySelectorAll(".car-card");

  cars.forEach((car) => {
    const price = parseInt(car.getAttribute("data-car-price") || "0", 10);
    const matches = price >= min && price <= max;
    car.style.display = matches ? "" : "none";
  });
}
    