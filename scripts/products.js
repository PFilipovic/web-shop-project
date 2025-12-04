import { proizvodiArr } from "./product-list.js";

const productsContainer = document.getElementById("products-container");
const sortSelect = document.getElementById("sort-select");

const filterCheckboxes = document.querySelectorAll(".product-filters input[type='checkbox']");

const minPriceInput = document.getElementById("min-price");
const maxPriceInput = document.getElementById("max-price");

function renderProducts(list) {
  productsContainer.innerHTML = "";

  if (list.length === 0) {
    productsContainer.innerHTML = "<p>Nema proizvoda</p>";
    return;
  }

  list.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const img = document.createElement("img");
    img.src = product.slika;

    const title = document.createElement("h3");
    title.textContent = product.ime;

    const description = document.createElement("p");
    description.textContent = product.opis;

    const price = document.createElement("p");
    price.textContent = "€" + product.cijena.toFixed(2);
    price.classList.add("product-price");

    const addToCartBtn = document.createElement("button");
    addToCartBtn.textContent = "Dodaj u košaricu";
    addToCartBtn.classList.add("add-to-cart-btn");

    addToCartBtn.addEventListener("click", event => {
      event.stopPropagation();

      const cart = JSON.parse(localStorage.getItem("kosarica")) || [];
      cart.push(product);

      localStorage.setItem("kosarica", JSON.stringify(cart));
      alert("Proizvod dodan u košaricu");
    });

    card.append(img, title, description, price, addToCartBtn);

    card.addEventListener("click", () => {
      window.location.href = `product-details.html?id=${product.opis}`;
    });

    productsContainer.appendChild(card);
  });
}

renderProducts(proizvodiArr);

function filterProducts() {
  const selectedCategories = Array.from(filterCheckboxes)
    .filter(ch => ch.checked)
    .map(ch => ch.name);

  const min = parseFloat(minPriceInput.value) || 0;
  const max = parseFloat(maxPriceInput.value) || Infinity;
  const sortValue = sortSelect.value;

  let filtered = proizvodiArr.filter(p => {
    const isInCategory =
      selectedCategories.length === 0 || selectedCategories.includes(p.id);
    const isInPriceRange = p.cijena >= min && p.cijena <= max;

    return isInCategory && isInPriceRange;
  });

  if (sortValue === "price-asc") {
    filtered.sort((a, b) => a.cijena - b.cijena);
  } else if (sortValue === "price-desc") {
    filtered.sort((a, b) => b.cijena - a.cijena);
  }

  renderProducts(filtered);
}

sortSelect.addEventListener("change", filterProducts);
filterCheckboxes.forEach(ch => ch.addEventListener("change", filterProducts));
minPriceInput.addEventListener("input", filterProducts);
maxPriceInput.addEventListener("input", filterProducts);