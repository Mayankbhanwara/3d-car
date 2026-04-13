function toggleDetails(button) {
    const details = button.nextElementSibling;
    const isVisible = details.style.display === "block";
    details.style.display = isVisible ? "none" : "block";
    button.textContent = isVisible ? "View Details" : "Hide Details";
}

function addToCart(name, model, color, speed, engine, imageUrl) {
    if (!window.Auth || !window.Auth.requireLogin) {
        alert("Auth system not loaded. Please refresh the page.");
        return;
    }
    if (!window.Auth.requireLogin("Please login/signup to add cars to your cart.")) return;

    // Create a car object
    let car = {
        name: name,
        model: model,
        color: color,
        speed: speed,
        engine: engine,
        image: imageUrl   // Save the image URL
    };
    
    // Get existing cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Add new car to cart
    cart.push(car);
    
    // Save updated cart back to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    alert('Car added to cart successfully!');
    if (window.UI && typeof window.UI.updateCartCount === "function") {
        window.UI.updateCartCount();
    }
}

function parseDetailsFromCard(cardEl) {
  const title = cardEl.querySelector(".card-title")?.textContent?.trim() || "Car";
  const img = cardEl.querySelector("img")?.getAttribute("src") || "";

  const details = { name: title, model: "", color: "", speed: "", engine: "", imageUrl: img };

  const pList = cardEl.querySelectorAll(".car-details p");
  pList.forEach((p) => {
    const text = (p.textContent || "").trim();
    const lower = text.toLowerCase();
    const value = text.split(":").slice(1).join(":").trim();
    if (!value) return;
    if (lower.includes("model")) details.model = value;
    else if (lower.includes("colour") || lower.includes("color")) details.color = value;
    else if (lower.includes("top speed")) details.speed = value;
    else if (lower.includes("engine")) details.engine = value;
  });

  // Fallbacks
  if (!details.model) details.model = `${title.replace(/\s+/g, "-").toUpperCase()}-${new Date().getFullYear()}`;
  if (!details.color) details.color = "Standard";
  if (!details.speed) details.speed = "-";
  if (!details.engine) details.engine = "-";

  return details;
}

document.addEventListener("DOMContentLoaded", () => {
  // Ensure "Add To Cart" works for cards that don't have inline onclick.
  document.querySelectorAll("button").forEach((btn) => {
    const label = (btn.textContent || "").trim().toLowerCase();
    if (label !== "add to cart") return;
    if (btn.getAttribute("onclick")) return;

    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      if (!card) return;
      const details = parseDetailsFromCard(card);
      addToCart(details.name, details.model, details.color, details.speed, details.engine, details.imageUrl);
    });
  });
});
