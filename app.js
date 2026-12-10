let foodList = [];
let cart = [];
let totalPrice = 0;

fetchFoods()

// Init foodList
function fetchFoods() {
    fetch("foods.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load data");
        };

        return response.json();
    })
    .then(data => {
        foodList = data;
        renderFoodList()
        renderCartList()
    })
    .catch(error => {
        console.error(error);
    });
}

// Show Food List
function renderFoodList() {
    const list = document.getElementById('food-list');
    list.innerHTML = "";

    foodList.forEach(item => {
        const li = document.createElement("li");

        const info = document.createElement("div");

        info.className = "food-info";
        info.innerHTML = `
        <strong>${item.name}</strong>
        <span class="food-price">VND${item.price.toLocaleString()}</span>`;

        const addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = "add-btn";
        addBtn.textContent = "+ Add";
        addBtn.addEventListener("click", () => addToCart(item));

        li.appendChild(info);
        li.appendChild(addBtn);
        list.appendChild(li);
    });

};

// Show Cart List
function renderCartList() {
    const list = document.getElementById('cart-list');
    list.innerHTML = ""

    cart.forEach(item => {
    const li = document.createElement("li");

    const info = document.createElement("div");

    info.className = "food-info"
    info.innerHTML = `
    <strong>${item.name}</strong>
    <span class="item-price">VND${item.price.toLocaleString()}</span>
    <span class="item-quanity">${item.quantity}</span>
    `

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-btn";
    removeBtn.textContent = "- Remove";
    removeBtn.dataset.id = item.id;

    li.appendChild(info);
    li.appendChild(removeBtn);
    list.appendChild(li);

    })
};

// Mouse Event - Event Delegation
const cartList = document.getElementById("cart-list");

cartList.addEventListener("click", (e) => {
    const button = e.target.closest(".remove-btn");

    if (!button) return;

    const id = Number(button.dataset.id);
    const item = cart.find(cartItem => cartItem.id === id);

    if (item) {
        removeFromCart(item);
    }
});

// Add to Cart
function addToCart(item) {
    // Check if the item is already in the cart
    const existingItem = cart.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    renderCartList();
    calculatePrice();
};

// Remove from cart
function removeFromCart(item) {
    const existingItem = cart.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
        existingItem.quantity -= 1;
        if (existingItem.quantity === 0) {
            cart.splice(cart.indexOf(existingItem), 1);
        }
    };

    renderCartList();
    calculatePrice();
};

// Calculate price
function calculatePrice() {

    totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
);
    const displayTotalPrice = document.getElementById('price');
    displayTotalPrice.innerHTML = `VND${totalPrice.toLocaleString()}`;

    updatePurchaseBtn();

};

const purchaseBtn = document.getElementById("purchase-btn");
const purchaseForm = purchaseBtn.form;

// Update button state
function updatePurchaseBtn() {
    purchaseBtn.disabled = cart.length === 0;
}

// Clear shopping cart
function clearCart() {
    cart.length = 0;

    renderCartList();
    calculatePrice();
}

// Form Event - Submit
purchaseForm.addEventListener("submit", purchase);

function purchase(e) {
    e.preventDefault();

    // Prevent empty cart checkout
    if (cart.length === 0) return;

    alert(
        `Purchase successful!\n` +
        `Total: VND ${totalPrice.toLocaleString()}`
    );

    console.log("Purchased");

    clearCart();
}

// Keyboard Event - Enter and Escape
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        e.preventDefault();

        if (!e.repeat) {
            clearCart();
        }
    }

    if (e.key === "Enter" && !purchaseBtn.disabled) {
        e.preventDefault();

        if (!e.repeat) {
            purchaseForm.requestSubmit();
        }
    }
});

// Initialize price and button state
calculatePrice();
