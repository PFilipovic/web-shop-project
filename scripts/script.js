import { proizvodiArr } from "./product-list.js";

function renderFeaturedProducts() {
  const container = document.getElementById("featured-container");
  container.innerHTML = "";

  const lastThree = proizvodiArr.slice(-3);

  lastThree.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const image = document.createElement("img");
    image.src = product.slika;

    const name = document.createElement("h3");
    name.innerText = product.ime;

    const description = document.createElement("p");
    description.innerText = product.opis;

    const price = document.createElement("p");
    price.innerText = "€" + product.cijena.toFixed(2);
    price.classList.add("product-price");

    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(description);
    card.appendChild(price);

    container.appendChild(card);
  });
}

renderFeaturedProducts();

function renderNewProducts() {
  const container = document.getElementById("new-container");
  container.innerHTML = "";

  const firstThree = proizvodiArr.slice(0, 3);

  firstThree.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const image = document.createElement("img");
    image.src = product.slika;

    const name = document.createElement("h3");
    name.innerText = product.ime;

    const description = document.createElement("p");
    description.innerText = product.opis;

    const price = document.createElement("p");
    price.innerText = "€" + product.cijena.toFixed(2);
    price.classList.add("product-price");

    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(description);
    card.appendChild(price);

    container.appendChild(card);
  });
}

renderNewProducts();

const yearElement = document.getElementById("year");
yearElement.textContent = new Date().getFullYear();