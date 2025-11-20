// SELECT ELEMENTS
const cartCount = document.getElementById("cart-count");
const cartPopup = document.getElementById("cartPopup");
const openCartBtn = document.getElementById("openCart");
const closeCartBtn = document.getElementById("closeCart");
const cartItemsContainer = document.getElementById("cartItems");
const popupTotal = document.getElementById("popupTotal");

let cart = [];

// OPEN CART
openCartBtn.addEventListener("click", () => {
    cartPopup.style.display = "flex";
    renderCart();
});

// CLOSE CART
closeCartBtn.addEventListener("click", () => {
    cartPopup.style.display = "none";
});

// ADD TO CART
const addButtons = document.querySelectorAll(".addBtn");

addButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        const card = e.target.closest(".card");
        const productId = card.dataset.id;
        const productName = card.dataset.name;
        const productPrice = parseInt(card.dataset.price);
        const productImage = card.dataset.image;

        const existing = cart.find(item => item.id === productId);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                id: productId,
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            });
        }
        updateCart();
    });
});

// UPDATE CART
function updateCart() {
    cartCount.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);
    renderCart();
}

// RENDER CART
function renderCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>Rs ${item.price} x ${item.quantity}</p>
            </div>
            <button class="removeBtn" data-id="${item.id}">Remove</button>
        `;

        cartItemsContainer.appendChild(cartItem);
    });

    popupTotal.textContent = total;

    // REMOVE ITEM
    const removeBtns = document.querySelectorAll(".removeBtn");
    removeBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            cart = cart.filter(item => item.id !== id);
            updateCart();
        });
    });
}
