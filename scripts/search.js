import { proizvodiArr } from "./product-list.js";

const patternSearchInput = document.getElementById('pattern-search-input')
const searchDisplay = document.getElementById('search-display')


patternSearchInput.addEventListener('input', function() {
    findMatchingProducts(proizvodiArr, patternSearchInput.value)
})

function findMatchingProducts(proizvodiArr, pattern) {
    if (pattern.trim() === "") {
        searchDisplay.innerHTML = "";
        searchDisplay.style.display = "none";
        return;
    }
    searchDisplay.innerHTML = '';
    const regex = new RegExp(pattern, 'i');
    const found = proizvodiArr.filter(function (product) {
        return regex.test(product.ime);
    });
    if (found.length === 0) {
        searchDisplay.style.display = "none";
        return;
    }
    found.forEach(function (product) {
        renderProduct(product)
    });
    searchDisplay.style.display = "block";
}


function renderProduct(productObject) {
  const { slika, ime, opis, cijena } = productObject;
  const productCard = document.createElement('aside');
  productCard.classList.add('product-card');
  const imageElem = document.createElement('img')
  const nameElem = document.createElement('p')
  const priceElem = document.createElement('p');

  imageElem.src = slika;
  nameElem.innerHTML = ime;
  priceElem.innerHTML = "€" + cijena;

  productCard.appendChild(imageElem);
  productCard.appendChild(nameElem);
  productCard.appendChild(priceElem);
  searchDisplay.appendChild(productCard);
  
  productCard.addEventListener('click', function() {
      window.location.href = `product-details.html?id=${productObject.opis}`;
  });
}

