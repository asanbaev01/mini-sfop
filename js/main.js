const products = [
  { id: 1, name: "Gaming Mouse", price: 1200, image: "https://via.placeholder.com/200" },
  { id: 2, name: "Mechanical Keyboard", price: 3500, image: "https://via.placeholder.com/200" },
  { id: 3, name: "Headphones", price: 2200, image: "https://via.placeholder.com/200" }
];

const productsDiv = document.getElementById("products");
const searchInput = document.getElementById("search");
  const logoutBtn = document.getElementById("logoutBtn");
function renderProducts(list) {
  

// Эгер login болбогон болсо, index.htmlге киргизбөө
if(localStorage.getItem("loggedIn") !== "true"){
  window.location.href = "login.html";
}

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
});

  productsDiv.innerHTML = "";

  list.forEach(p => {
    productsDiv.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <h3>${p.name}</h3>
        <p>${p.price} сом</p>
        <button onclick='addToCart(${JSON.stringify(p)})'>Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let found = cart.find(item => item.id === product.id);

  if (found) {
    found.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Себетке кошулду!");
}

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );
  renderProducts(filtered);
});

renderProducts(products);
