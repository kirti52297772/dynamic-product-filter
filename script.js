// Product data
const products = [
    { name: "Wireless Headphones", category: "electronics", price: 129.99 },
    { name: "Cotton T-Shirt", category: "fashion", price: 24.99 },
    { name: "Book", category: "books", price: 15.50 },
    { name: "Laptop", category: "electronics", price: 799.99 }
];

// DOM elements
const grid = document.getElementById("productGrid");
const filter = document.getElementById("filter");

// Function to display products
function displayProducts(category) {
    grid.innerHTML = "";

    const filteredProducts =
        category === "all"
            ? products
            : products.filter(product => product.category === category);

    filteredProducts.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <span class="badge ${product.category === 'fashion' ? 'clothing' : ''}">
                ${product.category}
            </span>
        `;

        grid.appendChild(card);
    });
}

// Dropdown change event
filter.addEventListener("change", () => {
    displayProducts(filter.value);
});

// Initial load
displayProducts("all");
