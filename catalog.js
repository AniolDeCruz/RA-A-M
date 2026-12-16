const grid = document.querySelector(".catalog__grid");
const cards = Array.from(document.querySelectorAll(".catalog-card"));
const typeInputs = Array.from(document.querySelectorAll('input[name="type"]'));
const brandInputs = Array.from(document.querySelectorAll('input[name="brand"]'));
const priceMinInput = document.querySelector('input[name="price-min"]');
const priceMaxInput = document.querySelector('input[name="price-max"]');
const sortSelect = document.querySelector("#sort-products");
const emptyMessage = document.querySelector(".catalog__empty");
const cartCount = document.querySelector(".header__cart-count");
let cartItems = 0;

function parsePrice(value) {
    return value === "" ? null : Number(value);
}

function applyFilters() {
    const selectedType = typeInputs.find((input) => input.checked)?.value || "all";
    const selectedBrand = brandInputs.find((input) => input.checked)?.value || "all";
    const minPrice = parsePrice(priceMinInput.value);
    const maxPrice = parsePrice(priceMaxInput.value);
    let visibleCount = 0;

    cards.forEach((card) => {
        const price = Number(card.dataset.price);
        const visible =
            (selectedType === "all" || card.dataset.type === selectedType) &&
            (selectedBrand === "all" || card.dataset.brand === selectedBrand) &&
            (minPrice === null || price >= minPrice) &&
            (maxPrice === null || price <= maxPrice);

        card.hidden = !visible;
        if (visible) visibleCount += 1;
    });

    emptyMessage.hidden = visibleCount !== 0;
}

function sortCards() {
    const sorted = [...cards];

    if (sortSelect.value === "price-low") {
        sorted.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
    } else if (sortSelect.value === "price-high") {
        sorted.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
    } else {
        sorted.sort((a, b) => cards.indexOf(a) - cards.indexOf(b));
    }

    sorted.forEach((card) => grid.appendChild(card));
}

typeInputs.forEach((input) => {
    input.addEventListener("change", applyFilters);
});

brandInputs.forEach((input) => {
    input.addEventListener("change", applyFilters);
});

[priceMinInput, priceMaxInput].forEach((input) => {
    input.addEventListener("input", applyFilters);
});

sortSelect.addEventListener("change", sortCards);

document.querySelectorAll(".catalog-card__button").forEach((button) => {
    button.addEventListener("click", () => {
        cartItems += 1;
        cartCount.textContent = String(cartItems);
        cartCount.classList.add("is-visible");
        button.textContent = "Añadido";
        button.classList.add("is-added");
        window.setTimeout(() => {
            button.textContent = "Añadir al carrito";
            button.classList.remove("is-added");
        }, 1200);
    });
});

document.querySelector(".newsletter").addEventListener("submit", (event) => {
    event.preventDefault();
});
