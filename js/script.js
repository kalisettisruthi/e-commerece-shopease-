// Dummy product list (can also load from products.json)
const products = [
  {id: 1, name: "Laptop", price: 500, image: "images/laptop.jpg"},
  {id: 2, name: "Mobile", price: 300, image: "images/mobile.jpg"},
  {id: 3, name: "Headphones", price: 50, image: "images/headphones.jpg"},
];

// Load products on index.html
if (document.getElementById("productList")) {
  const productList = document.getElementById("productList");
  products.forEach(p => {
    let item = document.createElement("div");
    item.classList.add("product");
    item.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productList.appendChild(item);
  });
}

// Cart in localStorage
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

// User Registration
if (document.getElementById("registerForm")) {
  document.getElementById("registerForm").addEventListener("submit", e => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = {
      username: document.getElementById("registerUsername").value,
      email: document.getElementById("registerEmail").value,
      password: document.getElementById("registerPassword").value
    };
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful!");
    window.location.href = "login.html";
  });
}

// User Login
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let validUser = users.find(u => u.email === email && u.password === password);

    if (validUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));
      alert("Login successful!");
      window.location.href = "index.html";
    } else {
      alert("Invalid credentials!");
    }
  });
}
