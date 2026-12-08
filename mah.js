let cart = [];

const cartContainer = document.getElementById("cart-container");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

const addButtons = document.querySelectorAll(".food-bottom button");

addButtons.forEach(button => {
    button.addEventListener("click", function() {
        const card = button.closest(".food-card");
        const name = card.dataset.name;
        const price = Number(card.dataset.price);
        cart.push({
            name: name,
            price: price
        });

        updateCart();

    });
});

function updateCart() {

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>EGP ${item.price}</span>

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;

    });
    cartCount.textContent = cart.length;
    let total = 0;
    cart.forEach(item => {
        total += item.price;
    });
    cartTotal.textContent = total.toLocaleString("en-EG");
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

document.querySelector(".cart-btn").addEventListener("click", function() {
    cartContainer.classList.toggle("active");
});
document.getElementById("close-cart").addEventListener("click", function() {
    cartContainer.classList.remove("active");
});


function searchItems(inputId, itemsClass) {

    const searchInput = document.getElementById(inputId);
    const items = document.querySelectorAll(itemsClass);

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase().trim();

        items.forEach(item => {

            const itemName = item.dataset.name.toLowerCase();

            if (itemName.includes(searchValue)) {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }

        });

    });

}

searchItems("food-search", ".food-card");
searchItems("offer-search", ".offer-card");

const detailsPopup = document.getElementById("details-popup");

const detailsImage = document.getElementById("details-image");
const detailsName = document.getElementById("details-name");
const detailsDescription = document.getElementById("details-description");
const detailsPrice = document.getElementById("details-price");

const closeDetails = document.getElementById("close-details");
const foodCards = document.querySelectorAll(".food-card");

foodCards.forEach(card => {

    card.addEventListener("click", function(event) {if (event.target.closest("button")) {
            return;
        }

        const image = card.querySelector("img").src;
        const name = card.dataset.name;
        const price = card.dataset.price;
        const description = card.querySelector(".food-info p").textContent;

        detailsImage.src = image;
        detailsName.textContent = name;
        detailsDescription.textContent = description;
        detailsPrice.textContent = "EGP " + price;

        detailsPopup.classList.add("active");

    });

});

closeDetails.addEventListener("click", function() {
    detailsPopup.classList.remove("active");
});

detailsPopup.addEventListener("click", function(event) {

    if (event.target === detailsPopup) {
        detailsPopup.classList.remove("active");
    }

});

const orderForm = document.querySelector(".order-form");
const orderSummary = document.getElementById("order-summary");
const summaryDetails = document.getElementById("summary-details");
const summaryTotal = document.getElementById("summary-total");

const foodPrices = {
    "Classic Burger": 250,
    "Italian Pizza": 350,
    "Creamy Pasta": 280,
    "Chicken Sandwich": 180,
    "Cheesecake": 245,
    "Puncake": 150
};

orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customerName = document.getElementById("customer-name").value;
    const customerPhone = document.getElementById("customer-phone").value;
    const customerAddress = document.getElementById("address").value;

    const selectedMeal = document.getElementById("meal-choice").value;
    const selectedDessert = document.getElementById("dessert-choice").value;
    const quantity = Number(document.getElementById("quantity").value);
    let total = 0;
    summaryDetails.innerHTML = "";

     const customerInfo = document.createElement("div");

    customerInfo.innerHTML = `
        <h3>Customer Information</h3>
        <p>Name: ${escapeHTML(customerName)}</p>
        <p>Phone: ${escapeHTML(customerPhone)}</p>
        <p>Address: ${escapeHTML(customerAddress)}</p>
    `;
    summaryDetails.appendChild(customerInfo);
    function addOrderItem(name, price) {
        const item = document.createElement("div");
        item.classList.add("summary-item");

        item.innerHTML = `
            <span>${escapeHTML(name)} × ${quantity}</span>
            <span>EGP ${(price * quantity).toLocaleString("en-EG")}</span>
        `;
         summaryDetails.appendChild(item);
        total += price * quantity;
    }
if (selectedMeal) {
        addOrderItem(selectedMeal, foodPrices[selectedMeal]);
    }
if (selectedDessert) {
        addOrderItem(selectedDessert, foodPrices[selectedDessert]);
    }

    summaryTotal.textContent = total.toLocaleString("en-EG");

    orderSummary.classList.add("active");

    orderSummary.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}