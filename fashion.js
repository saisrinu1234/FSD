function loadForYou() {
  const products = [
    {
      imageUrl: "images/iphone.jpg",
      name: "iPhone 14",
      price: 70000,
      discount: "10% OFF",
    },
    {
      imageUrl: "images/s1.jpg",
      name: "Casual Shirt",
      price: 1200,
      discount: "30% OFF",
    },
    {
      imageUrl: "images/s2.jpg",
      name: "Running Shoes",
      price: 2500,
      discount: "20% OFF",
    },
    {
      imageUrl: "images/w1.jpg",
      name: "Smart Watch",
      price: 3000,
      discount: "15% OFF",
    },
    {
      imageUrl: "images/iphone.jpg",
      name: "iPhone 14",
      price: 70000,
      discount: "10% OFF",
    },
    {
      imageUrl: "images/s1.jpg",
      name: "Casual Shirt",
      price: 1200,
      discount: "30% OFF",
    },
    {
      imageUrl: "images/s3.jpg",
      name: "Casual Shirt",
      price: 70000,
      discount: "10% OFF",
    },
    {
      imageUrl: "images/s6.jpg",
      name: "Casual T-Shirt",
      price: 1200,
      discount: "30% OFF",
    },
  ];
  const container = document.getElementById("suggested");
  window.allProducts = products;

  if (!container) return;

  products.forEach((product, index) => {
    const div = document.createElement("div");
    div.classList.add("product-card");

    div.innerHTML = `
    <img src="${product.imageUrl}" width="150" 
         onclick="openProduct(${index})">
    <h3>${product.name}</h3>
    <p>Price: ₹${product.price}</p>
    <p style="color: green;">${product.discount}</p>
  `;

    container.appendChild(div);
  });
}

function loadFashion() {
  const products = [
    {
      imageUrl: "images/iphone.jpg",
      name: "iPhone",
      price: 70000,
      discount: "10% OFF",
    },
    {
      imageUrl: "images/s1.jpg",
      name: "Shoes",
      price: 2000,
      discount: "20% OFF",
    },
    {
      imageUrl: "images/iphone.jpg",
      name: "iPhone",
      price: 70000,
      discount: "10% OFF",
    },
    {
      imageUrl: "images/s1.jpg",
      name: "Shoes",
      price: 2000,
      discount: "20% OFF",
    },
    {
      imageUrl: "images/iphone.jpg",
      name: "iPhone",
      price: 70000,
      discount: "10% OFF",
    },
    {
      imageUrl: "images/s1.jpg",
      name: "Shoes",
      price: 2000,
      discount: "20% OFF",
    },
  ];

  const container = document.getElementById("suggested");

  if (!container) return;
  products.forEach((product, index) => {
    const div = document.createElement("div");
    div.classList.add("fashion-card");

    div.innerHTML = `
    <img src="${product.imageUrl}" width="150" 
         onclick="openProduct(${index})">
    <h3>${product.name}</h3>
    <p>Price: ₹${product.price}</p>
    <p style="color: green;">${product.discount}</p>
  `;

    container.appendChild(div);
  });
}

function LoadMoreProducts() {
  const products = [
    {
      imageUrl: "images/iphone.jpg",
      name: "iPhone 14",
      price: 70000,
      discount: "10% OFF",
    },
    {
      imageUrl: "images/s1.jpg",
      name: "Casual Shirt",
      price: 1200,
      discount: "30% OFF",
    },
    {
      imageUrl: "images/s2.jpg",
      name: "Running Shoes",
      price: 2500,
      discount: "20% OFF",
    },
    {
      imageUrl: "images/w1.jpg",
      name: "Smart Watch",
      price: 3000,
      discount: "15% OFF",
    },
    {
      imageUrl: "images/iphone.jpg",
      name: "iPhone 14",
      price: 70000,
      discount: "10% OFF",
    },
    {
      imageUrl: "images/s1.jpg",
      name: "Casual Shirt",
      price: 1200,
      discount: "30% OFF",
    },
    {
      imageUrl: "images/s3.jpg",
      name: "Casual Shirt",
      price: 70000,
      discount: "10% OFF",
    },
    {
      imageUrl: "images/s6.jpg",
      name: "Casual T-Shirt",
      price: 1200,
      discount: "30% OFF",
    },
  ];
  const container = document.getElementById("more-products");
  window.allProducts = products;

  if (!container) return;

  products.forEach((product, index) => {
    const div = document.createElement("div");
    div.classList.add("product-card");

    div.innerHTML = `
    <img src="${product.imageUrl}" width="150" 
         onclick="openProduct(${index})">
    <h3>${product.name}</h3>
    <p>Price: ₹${product.price}</p>
    <p style="color: green;">${product.discount}</p>
  `;

    container.appendChild(div);
  });
}

function goToCart() {
  const defaultCart = [
    {
      imageUrl: "images/iphone.jpg",
      name: "iPhone 14",
      price: 70000,
      discount: "10% OFF",
    },
    {
      imageUrl: "images/s1.jpg",
      name: "Casual Shirt",
      price: 1200,
      discount: "30% OFF",
    },
    {
      imageUrl: "images/s2.jpg",
      name: "Running Shoes",
      price: 2500,
      discount: "20% OFF",
    },
  ];

  let products = JSON.parse(localStorage.getItem("cart-products"));
  if (!products) {
    localStorage.setItem("cart-products", JSON.stringify(defaultCart));
    products = defaultCart;
  }

  const container = document.getElementById("content");
  if (!container) return;

  container.innerHTML = ""; // Clear old content
  if (products.length === 0) {
    // ✅ If cart is empty
    container.innerHTML = `<div class="empty-cart"><p>No items in cart<p></div>`;
    return;
  }

  products.forEach((product, index) => {
    const div = document.createElement("div");
    div.classList.add("cart-product");

    div.innerHTML = `
      <img src="${product.imageUrl}" alt="${product.name}" class="clickable">

      <div class="details">
        <h3 class="clickable">${product.name}</h3>
        <p class="price">₹${product.price}</p>
        <p class="discount">${product.discount}</p>

        <div class="actions">
          <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
          <span class="qty-display" id="qty-${index}">1</span>
          <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>

          <button class="remove-btn" onclick="removeProduct(${index})">Remove</button>
        </div>

        <p class="subtotal" id="subtotal-${index}">Subtotal: ₹${product.price}</p>
      </div>
    `;

    // Only open product page when image or name clicked
    div.querySelectorAll(".clickable").forEach((el) => {
      el.onclick = () => {
        localStorage.setItem("selectedProduct", JSON.stringify(product));
        window.open("product.html", "_self");
      };
    });

    container.appendChild(div);
  });
}
function updateQty(index, change) {
  // Get the cart from localStorage
  let cart = JSON.parse(localStorage.getItem("cart-products")) || [];

  // Get the current product
  let product = cart[index];
  if (!product) return;

  // Update quantity
  if (!product.quantity) product.quantity = 1; // Initialize if missing
  product.quantity += change;

  if (product.quantity < 1) product.quantity = 1; // Minimum 1

  // Update subtotal in DOM
  const qtyDisplay = document.getElementById(`qty-${index}`);
  const subtotal = document.getElementById(`subtotal-${index}`);
  if (qtyDisplay) qtyDisplay.textContent = product.quantity;
  if (subtotal)
    subtotal.textContent = `Subtotal: ₹${product.price * product.quantity}`;

  // Save updated cart back to localStorage
  localStorage.setItem("cart-products", JSON.stringify(cart));
}
// ✅ Remove product from cart
function removeProduct(index) {
  let products = JSON.parse(localStorage.getItem("cart-products"));
  products.splice(index, 1); // Remove the item from array
  localStorage.setItem("cart-products", JSON.stringify(products)); // Update localStorage
  goToCart(); // Re-render cart
}



function openProduct(index) {
  const product = window.allProducts[index];

  localStorage.setItem("selectedProduct", JSON.stringify(product));
  window.open("product.html", "_self");
}
