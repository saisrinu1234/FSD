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

function openProduct(index) {
  const product = window.allProducts[index];

  localStorage.setItem("selectedProduct", JSON.stringify(product));
  window.open("product.html", "_self");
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
