const getData = async () => {
  try {
    const res = await fetch("http://localhost:8000/products", {
      method: "GET",
    });
    const data = await res.json();
    const row = document.querySelector(".row");

    data.forEach((product) => {
      const div = document.createElement("div");
      div.className = "col-4";
      div.innerHTML = `<div class="card">
              <img src="${product.image}" alt="${product.title}" />
                <h4>${product.title}</h4>
                <p>${
                  product.description.length > 30
                    ? product.description.slice(0, 30) + "..."
                    : product.description
                }</p>
                <b>${product.price} KGS</b>
                <a href="#">Подробнее</a>
              </div>`;
      row.appendChild(div);
    });
  } catch (err) {
    console.error(err);
  }
};
const form = document.getElementById("create-form");

const title = document.getElementById("title");
const description = document.getElementById("description");
const price = document.getElementById("price");
const image = document.getElementById("image");

const errors = document.querySelectorAll(".error");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let isValid = true;

  errors.forEach((err) => (err.textContent = ""));

  if (title.value.trim().length < 3) {
    title.nextElementSibling.textContent =
      "Title must be at least 3 characters";
    isValid = false;
  }

  if (description.value.trim().length < 10) {
    description.nextElementSibling.textContent =
      "Description must be at least 10 characters";
    isValid = false;
  }

  if (price.value.trim() === "" || isNaN(price.value) || price.value <= 0) {
    price.nextElementSibling.textContent =
      "Price must be a number greater than 0";
    isValid = false;
  }

  if (!image.files.length) {
    image.nextElementSibling.textContent = "Please select an image";
    isValid = false;
  }

  if (isValid) {
    console.log("Форма прошла валидацию успешно!");
    form.reset();
  }
});


getData();
