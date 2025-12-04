import { proizvodiArr } from "./product-list.js";

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// pronađi proizvod po ID-u
const proizvod = proizvodiArr.find(p => p.opis === productId);

// sigurnosna provjera
if (!proizvod) {
  document.querySelector(".product-details").innerHTML = `
    <p style="font-size: 22px; margin: 40px auto;">Proizvod nije pronađen.</p>
  `;
  throw new Error("Proizvod nije pronađen");
}

// popuni podatke
document.getElementById("product-image").src = proizvod.slika;
document.getElementById("product-name").textContent = proizvod.ime;
document.getElementById("product-description").textContent = proizvod.opis;
document.getElementById("product-price").textContent = "€" + proizvod.cijena.toFixed(2);

// dodavanje u košaricu
const cartMessage = document.getElementById("cart-message");
document.getElementById("add-to-cart-btn").addEventListener("click", () => {
  const kosarica = JSON.parse(localStorage.getItem("kosarica")) || [];
  kosarica.push(proizvod);
  localStorage.setItem("kosarica", JSON.stringify(kosarica));

  alert("Proizvod je dodan u košaricu!");
});