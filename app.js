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

    foodList.forEach(item => {
        const li = document.createElement("li");

        const info = document.createElement("div");

        info.className = "food-info";
        info.innerHTML = `
        <strong>${item.name}</strong>
        <span class="food-price">VND${item.price}</span>`;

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
    removeBtn.addEventListener("click", () => removeFromCart(item));

    li.appendChild(info);
    li.appendChild(removeBtn);
    list.appendChild(li);

    })
};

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
    const sumPrice = [];
    cart.forEach(item => {
        const price = item.quantity * item.price;

        sumPrice.push(price);
    });

    totalPrice = sumPrice.reduce((total, current) => total + current , 0);

    const displayTotalPrice = document.getElementById('price');
    displayTotalPrice.innerHTML = `VND${totalPrice.toLocaleString()}`;

};

const purchaseBtn = document.querySelector("#purchase-btn");
function updatePurchaseBtn() {
    purchaseBtn.disabled = totalPrice === 0;
}
purchaseBtn.addEventListener("click", purchase);
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !purchaseBtn.disabled) {
        purchase(e);
    }
});
function purchase(e) {
    e.preventDefault(); 
    //return to block everything if totalPrice === 0
    if (totalPrice === 0) return;
    console.log("Purchased");
};
