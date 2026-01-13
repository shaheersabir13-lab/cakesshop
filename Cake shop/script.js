// Alerts based on button label
document.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const label = e.currentTarget.textContent.toLowerCase();
    if (label.includes("order") || label.includes("shop")) {
      alert("🍰 Thanks for choosing Sweet Crumbs! Your delicious treats await.");
    } else if (label.includes("add to cart")) {
      alert("🛒 Added to cart! Don't forget to check out.");
    } else {
      alert("🧁 Welcome to Sweet Crumbs – Cakes & Desserts!");
    }
  });
});

// Smooth scroll for nav
document.querySelectorAll('header nav a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
