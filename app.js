const products = [
  {
    id: 1,
    name: "Premium Blackout Eyelet Curtains",
    desc: "Heavy textured weave, blocks 90% sunlight. Pair of 7ft panels.",
    price: 2450,
    image: "images/curtain1.jpg"
  },
  {
    id: 2,
    name: "Sheer Linen Day Curtains",
    desc: "Airy off-white linen blend for living rooms. 7ft / 9ft options.",
    price: 1650,
    image: "images/curtain2.jpg"
  },
  {
    id: 3,
    name: "Wooden Venetian Window Blinds",
    desc: "Custom-sized warm teak finish blinds with smooth tilt control.",
    price: 3200,
    image: "images/blinds.jpg"
  },
  {
    id: 4,
    name: "Zebra Dual-Layer Roller Blinds",
    desc: "Modern day-and-night light filtering fabric for bedrooms & offices.",
    price: 2800,
    image: "images/zebra.jpg"
  }
];

let cart = [];

const grid = document.getElementById("product-grid");
const cartDrawer = document.getElementById("cart-drawer");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");

function renderProducts() {
  grid.innerHTML = products.map(product => `
    <div class="card">
      <div class="card-img-placeholder">
        <img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'; this.parentElement.innerText='Add ${product.image} to images folder';" />
      </div>
      <h3>${product.name}</h3>
      <p class="desc">${product.desc}</p>
      <p class="price">₹${product.price.toLocaleString("en-IN")}</p>
      <button class="btn-primary" onclick="addToCart(${product.id})">Add to Basket</button>
    </div>
  `).join("");
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  updateCartUI();
  cartDrawer.classList.remove("hidden");
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  cartCountEl.textContent = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotalEl.textContent = total.toLocaleString("en-IN");

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="color:#6c665f;">Your basket is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <span>${item.name}</span>
      <div>
        <span>₹${item.price.toLocaleString("en-IN")}</span>
        <button class="remove-btn" onclick="removeFromCart(${index})">✕</button>
      </div>
    </div>
  `).join("");
}

document.getElementById("cart-btn").addEventListener("click", () => {
  cartDrawer.classList.remove("hidden");
});

document.getElementById("close-cart").addEventListener("click", () => {
  cartDrawer.classList.add("hidden");
});

// Direct WhatsApp Order Checkout
document.getElementById("whatsapp-order-btn").addEventListener("click", () => {
  if (cart.length === 0) return alert("Your basket is empty.");
  const itemList = cart.map(i => `- ${i.name} (₹${i.price})`).join("%0A");
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const message = `Hi Home Decor Alappuzha, I would like to place an order:%0A%0A${itemList}%0A%0ATotal: ₹${total}`;
  window.open(`https://wa.me{message}`, "_blank");
});

// Online Card/UPI Checkout Placeholder (for Razorpay Payment Link)
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) return alert("Your basket is empty.");
  alert("Connect your Razorpay Payment Link here to accept UPI, Cards & NetBanking in INR!");
});

updateCartUI();
renderProducts();
