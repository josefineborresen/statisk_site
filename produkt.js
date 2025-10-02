console.log("product loaded...");

const id = new URLSearchParams(window.location.search).get("id");
console.log("min id er", id);

const productUrl = "https://kea-alt-del.dk/t7/api/products/" + id;

const productcontainer = document.querySelector(".product_info");

console.log("product:", productUrl);

getData();

function getData() {
  fetch(productUrl).then((res) => res.json().then((data) => show(data)));
}

function show(product) {
  console.log("shows data", product);

  productcontainer.innerHTML += `



            <div>
                <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="t-shirt">
            </div>

            <div class="info">
                <h2>Produkt information</h2>
                <h3>Model name</h3>
                <p>${product.productdisplayname}</p>

                <h3>Color</h3>
                <p>Blue</p>

                <h3>Inventory number</h3>
                <p>1163</p>
            </div>

            <div class="add_to_basket">
                <p>Nike</p>

                <label for="size">Choose a size</label>
                <select id="size">
                    <option value="s">S</option>
                    <option value="m">M</option>
                    <option value="l">L</option>
                </select>
                <button>Add to basket</button>
            </div>

     `;
}
