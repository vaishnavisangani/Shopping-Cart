<<<<<<< HEAD

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts() {
    const container = document.getElementById("products");

    container.innerHTML = products.map(product => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <br>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(id) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        const product = products.find(product => product.id === id);
        cart.push({...product, quantity: 1});
    }

    updateCart();
}

function increaseQuantity(id) {
    const item = cart.find(product => product.id === id);
    if (item) item.quantity++;
    updateCart();
}

function decreaseQuantity(id) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(product => product.id !== id);
    updateCart();
}

function updateCart() {
    const container = document.getElementById("cart-items");

    container.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        container.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div class="quantity">
                    <button onclick="decreaseQuantity(${item.id})">−</button>
                    ${item.quantity}
                    <button onclick="increaseQuantity(${item.id})">+</button>
                </div>

                <button class="remove"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        `;
    });

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty!</p>";
    }

    document.getElementById("total-price").textContent = total;
    document.getElementById("cart-count").textContent = count;

    localStorage.setItem("cart", JSON.stringify(cart));
}

displayProducts();
updateCart();
=======

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts() {
    const container = document.getElementById("products");

    container.innerHTML = products.map(product => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <br>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(id) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        const product = products.find(product => product.id === id);
        cart.push({...product, quantity: 1});
    }

    updateCart();
}

function increaseQuantity(id) {
    const item = cart.find(product => product.id === id);
    if (item) item.quantity++;
    updateCart();
}

function decreaseQuantity(id) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(product => product.id !== id);
    updateCart();
}

function updateCart() {
    const container = document.getElementById("cart-items");

    container.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        container.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div class="quantity">
                    <button onclick="decreaseQuantity(${item.id})">−</button>
                    ${item.quantity}
                    <button onclick="increaseQuantity(${item.id})">+</button>
                </div>

                <button class="remove"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        `;
    });

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty!</p>";
    }

    document.getElementById("total-price").textContent = total;
    document.getElementById("cart-count").textContent = count;

    localStorage.setItem("cart", JSON.stringify(cart));
}

displayProducts();
updateCart();
>>>>>>> d55305a8762845fce2be8bd0648d6a7ede05dcc0
