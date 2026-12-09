
function Card(title, price, features) {
    return `
        <article class="pricing">
            <h2 class="title">${title}</h2>

            <p class="price">
                $${price}<span> /month</span>
            </p>

            <ul class="features">
                ${features.map(function(feature) {
                    return `<li>${feature}</li>`;
                }).join("")}
            </ul>

            <button class="btn" type="button">
                Start Trial
            </button>

            <p class="confirmation" aria-live="polite"></p>
        </article>
    `;
}

// Our pricing plan information
const plans = [
    {
        title: "Basic Plan",
        price: "9.99",
        features: [
            "1 GB Storage",
            "Basic Support",
            "All Core Features"
        ]
    },
    {
        title: "Pro Plan",
        price: "19.99",
        features: [
            "10 GB Storage",
            "Priority Support",
            "All Core Features",
            "Advanced Analytics"
        ]
    },
    {
        title: "Premium Plan",
        price: "29.99",
        features: [
            "Unlimited Storage",
            "24/7 Support",
            "All Core Features",
            "Advanced Analytics",
            "Premium Features"
        ]
    }
];

// Find the container in HTML
const pricingContainer = document.getElementById("pricing-cards");

// Create a card for every plan
plans.forEach(function(plan) {
    pricingContainer.innerHTML += Card(
        plan.title,
        plan.price,
        plan.features
    );
});

// Make the buttons respond to clicks
const buttons = document.querySelectorAll(".btn");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        const card = button.closest(".pricing");
        const planName = card.querySelector(".title").textContent;
        const confirmation = card.querySelector(".confirmation");

        confirmation.textContent = `Thank you! You selected the ${planName}.`;
        button.textContent = "Selected!";
    });
});
