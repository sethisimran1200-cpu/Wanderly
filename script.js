
const bookingForm = document.getElementById("bookingForm");

// Search destinations
function searchDestinations() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const cards = document.querySelectorAll(".destination-card");
    let found = 0;

    cards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        const visible = name.includes(search);

        card.style.display = visible ? "block" : "none";

        if (visible) found++;
    });

    document.getElementById("noResults").hidden = found !== 0;
}

// Search while typing
document.getElementById("searchInput").addEventListener("input", searchDestinations);

// Select destination from destination card
function selectDestination(destination) {
    document.getElementById("destination").value = destination;
    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

// Get existing bookings from LocalStorage
function getBookings() {
    return JSON.parse(localStorage.getItem("travelBookings")) || [];
}

// Save booking
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const booking = {
        id: Date.now(),
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        destination: document.getElementById("destination").value,
        date: document.getElementById("travelDate").value,
        travellers: document.getElementById("travellers").value
    };

    const bookings = getBookings();
    bookings.push(booking);

    localStorage.setItem("travelBookings", JSON.stringify(bookings));

    document.getElementById("bookingMessage").textContent =
        "Your booking has been saved successfully!";

    bookingForm.reset();

    displayBookings();
});

// Display bookings
function displayBookings() {
    const bookings = getBookings();
    const bookingsList = document.getElementById("bookingsList");

    bookingsList.innerHTML = "";

    if (bookings.length === 0) {
        bookingsList.innerHTML =
            "<p>No bookings yet. Book your first trip!</p>";
        return;
    }

    bookings.forEach(booking => {
        const item = document.createElement("div");
        item.className = "booking-item";

        const title = document.createElement("h3");
        title.textContent = booking.destination;

        const details = document.createElement("p");
        details.textContent =
            `Name: ${booking.name} | Travellers: ${booking.travellers}`;

        const date = document.createElement("p");
        date.textContent = `Travel Date: ${booking.date}`;

        const email = document.createElement("p");
        email.textContent = `Email: ${booking.email}`;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Cancel Booking";

        deleteButton.addEventListener("click", function() {
            cancelBooking(booking.id);
        });

        item.append(title, details, date, email, deleteButton);
        bookingsList.appendChild(item);
    });
}

// Cancel booking
function cancelBooking(id) {
    const updatedBookings = getBookings().filter(
        booking => booking.id !== id
    );

    localStorage.setItem(
        "travelBookings",
        JSON.stringify(updatedBookings)
    );

    displayBookings();
}

// Set minimum travel date to today
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

document.getElementById("travelDate").min = localToday;

// Load bookings when website opens
displayBookings();
