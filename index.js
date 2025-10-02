console.log("category loaded..");
const categoryContainer = document.querySelector("#categoryContainer");
// categoryContainer.innerHTML = "";

const url = "https://kea-alt-del.dk/t7/api/categories";

function getData(url) {
  fetch(url)
    .then((res) => res.json())
    .then((data) => showCategories(data));
}

getData(url);

function showCategories(categories) {
  console.log("showCategories loaded..", categories);

  categories.forEach((category) => {
    console.log("Looper", category);

    categoryContainer.innerHTML += `
        <a class="button" href="produktliste.html?category=${category.category}">
          ${category.category}
        </a>
      
    `;
  });

  //   categoryContainer.innerHTML += "</ul>";
}
