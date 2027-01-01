
function searchProperties() {
    const location = document
        .getElementById("location")
        .value.toLowerCase().trim();

    const type = document.getElementById("propertyType").value;
    const budget = document.getElementById("budget").value;

    const properties = document.querySelectorAll(".property-card");
    let found = 0;

    properties.forEach(property => {
        const propertyLocation =
            property.dataset.location.toLowerCase();

        const propertyType = property.dataset.type;
        const propertyPrice = Number(property.dataset.price);

        const locationMatch =
            !location || propertyLocation.includes(location);

        const typeMatch =
            type === "all" || propertyType === type;

        const budgetMatch =
            budget === "all" || propertyPrice <= Number(budget);

        if (locationMatch && typeMatch && budgetMatch) {
            property.style.display = "block";
            found++;
        } else {
            property.style.display = "none";
        }
    });

    document.getElementById("noResults").hidden = found !== 0;
}

function saveProperty(name) {
    let favourites = JSON.parse(
        localStorage.getItem("favourites") || "[]"
    );

    if (favourites.includes(name)) {
        favourites = favourites.filter(item => item !== name);
        alert("Property removed from favourites!");
    } else {
        favourites.push(name);
        alert("Property saved to favourites!");
    }

    localStorage.setItem("favourites", JSON.stringify(favourites));
}

function viewProperty(name) {
    alert("You selected: " + name +
        "\nContact us to know more about this property.");
}

function showLogin() {
    alert("Login and registration feature coming soon!");
}

document.getElementById("propertyForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Your property details have been submitted successfully!");

    this.reset();
});

document.getElementById("contactForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you! Your enquiry has been received.");

    this.reset();
});
