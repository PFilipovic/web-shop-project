let cart = JSON.parse(localStorage.getItem("kosarica")) || [];

const cartItemsContainer = document.getElementById("cart-items-container");
const cartTotalEl = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart-btn");

function renderCart() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Košarica je prazna.</p>";
    cartTotalEl.textContent = "";
    return;
  }

  let total = 0;

  cart.forEach(function (item, index) {
    total += item.cijena;

    const itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");

    const img = document.createElement("img");
    img.src = item.slika;
    img.alt = item.ime;

    const name = document.createElement("h3");
    name.textContent = item.ime;

    const price = document.createElement("p");
    price.textContent = "€" + item.cijena.toFixed(2);

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Ukloni";
    removeBtn.classList.add("cart-remove-btn");
    removeBtn.addEventListener("click", function () {
      removeFromCart(index);
    });

    itemDiv.appendChild(img);
    itemDiv.appendChild(name);
    itemDiv.appendChild(price);
    itemDiv.appendChild(removeBtn);

    cartItemsContainer.appendChild(itemDiv);
  });

  cartTotalEl.textContent = "Ukupno: €" + total.toFixed(2);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("kosarica", JSON.stringify(cart));
  renderCart();
}

clearCartBtn.addEventListener("click", function () {
  cart = [];
  localStorage.setItem("kosarica", "[]");
  renderCart();
});

renderCart();