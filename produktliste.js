const productList = document.querySelector(".product_list_container");
const productUrl = "https://kea-alt-del.dk/t7/api/products";

getData();

function getData() {
  console.log("getData ....");
  fetch(productUrl)
    .then((res) => res.json())
    .then((data) => showProducts(data));
}

function showProducts(products) {
  productList.innerHTML = "";
  console.log("MINE PRODUCTS: ", products);

  products.forEach((product) => {
    const soldOutClass = product.soldout ? "soldOut" : "";

    productList.innerHTML += `
      <article class="${soldOutClass}">
        <a href="produkt.html?id=${product.id}">
          <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="${product.productdisplayname}">
        </a>

        <h2>${product.productdisplayname}</h2>
        <p class="category">${product.articletype} - ${product.brandname}</p>
        <p>DKK ${product.price},-</p>

        <a href="produkt.html?id=${product.id}">Read more</a>
      </article>`;
  });
}
