document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.querySelector(".search-section input");
    const categorySelect = document.querySelector(".search-section select");
    const productCards = document.querySelectorAll(".product-card");

    if (searchInput && categorySelect && productCards.length > 0) {

        function filterProducts() {

            const searchValue = searchInput.value.toLowerCase();
            const categoryValue = categorySelect.value.toLowerCase();

            productCards.forEach(card => {

                const title = card.querySelector("h3").textContent.toLowerCase();

                let category = "";

                if (
                    title.includes("sofa") ||
                    title.includes("bed") ||
                    title.includes("table")
                ) {
                    category = "furniture";
                } else {
                    category = "appliances";
                }

                const matchesSearch = title.includes(searchValue);

                const matchesCategory =
                    categoryValue === "all categories" ||
                    category === categoryValue;

                if (matchesSearch && matchesCategory) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }

            });

        }

        searchInput.addEventListener("keyup", filterProducts);
        categorySelect.addEventListener("change", filterProducts);

    }

    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Thank you! Your message has been sent.");
            contactForm.reset();
        });

    }

    const maintenanceForm = document.querySelector(".maintenance-form");

    if (maintenanceForm) {

        maintenanceForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Maintenance request submitted successfully.");
            maintenanceForm.reset();
        });

    }

    const loginForm = document.querySelector(".login-form");

    if (loginForm) {

        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Login Successful!");
        });

    }

    const registerForm = document.querySelector(".register-form");

    if (registerForm) {

        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Registration Successful!");
        });

    }

    const checkoutForm = document.querySelector(".checkout-form");

    if (checkoutForm) {

        checkoutForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Order placed successfully!");
        });

    }

});
const params = new URLSearchParams(window.location.search);
const product = params.get("product");

if (document.getElementById("product-title")) {

    const products = {

        sofa: {
            title: "Modern Sofa",
            rent: "Monthly Rent : ₹799",
            deposit: "Security Deposit : ₹2000",
            image: "../images/sofa.jpg",
            description: "Upgrade your living space with our premium Modern Sofa. Comfortable, stylish and perfect for homes and apartments."
        },

        bed: {
            title: "Wooden Bed",
            rent: "Monthly Rent : ₹999",
            deposit: "Security Deposit : ₹2500",
            image: "../images/bed.jpg",
            description: "Premium wooden bed with a sturdy frame. Ideal for bedrooms, hostels and rental homes."
        },

        table: {
            title: "Dining Table",
            rent: "Monthly Rent : ₹699",
            deposit: "Security Deposit : ₹1500",
            image: "../images/table.jpg",
            description: "Elegant dining table suitable for families and modern apartments."
        },

        fridge: {
            title: "Refrigerator",
            rent: "Monthly Rent : ₹1199",
            deposit: "Security Deposit : ₹3000",
            image: "../images/fridge.jpg",
            description: "Energy-efficient refrigerator with spacious storage and modern cooling technology."
        },

        washing: {
            title: "Washing Machine",
            rent: "Monthly Rent : ₹899",
            deposit: "Security Deposit : ₹2500",
            image: "../images/washing-machine.jpg",
            description: "Fully automatic washing machine with multiple wash programs for easy laundry."
        },

        tv: {
            title: "Smart TV",
            rent: "Monthly Rent : ₹1099",
            deposit: "Security Deposit : ₹2800",
            image: "../images/tv.jpg",
            description: "43-inch Full HD Smart TV with built-in streaming apps and vibrant display."
        }

    };

    if (products[product]) {

        document.getElementById("product-title").textContent = products[product].title;
        document.getElementById("product-description").textContent = products[product].description;
        document.getElementById("product-rent").textContent = products[product].rent;
        document.getElementById("product-deposit").textContent = products[product].deposit;

        document.getElementById("product-image").style.background =
            `url('${products[product].image}') center center / cover no-repeat`;

    }

}