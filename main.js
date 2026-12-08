document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  const tabs = [...document.querySelectorAll(".tab")];
  const cards = [...document.querySelectorAll(".product-card")];
  const count = document.getElementById("result-count");
  const search = document.getElementById("product-search");
  let activeFilter = new URLSearchParams(location.search).get("category") || "all";
  if (!tabs.some(t => t.dataset.filter === activeFilter)) activeFilter = "all";

  function updateProducts() {
    const term = (search?.value || "").trim().toLocaleLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
      const textMatch = !term || card.textContent.toLocaleLowerCase().includes(term);
      const visible = categoryMatch && textMatch;
      card.hidden = !visible;
      if (visible) shown++;
    });
    tabs.forEach(tab => {
      const active = tab.dataset.filter === activeFilter;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    if (count) count.textContent = String(shown);
    let empty = document.querySelector(".no-results");
    if (!shown && cards.length) {
      if (!empty) {
        empty = document.createElement("div");
        empty.className = "no-results";
        empty.textContent = "No products match your search. Try another name or category.";
        document.querySelector(".product-grid")?.append(empty);
      }
    } else empty?.remove();
  }

  tabs.forEach(tab => tab.addEventListener("click", () => {
    activeFilter = tab.dataset.filter;
    updateProducts();
  }));
  search?.addEventListener("input", updateProducts);
  updateProducts();
});
