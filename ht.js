// Activate Lucide icons
lucide.createIcons();


// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


// Close mobile menu after clicking a link
document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });

});


// ===============================
// DARK MODE
// ===============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("svg");

    if (document.body.classList.contains("dark")) {
        icon.setAttribute("data-lucide", "sun");
    } else {
        icon.setAttribute("data-lucide", "moon");
    }

    themeBtn.innerHTML = document.body.classList.contains("dark")
        ? '<i data-lucide="sun"></i>'
        : '<i data-lucide="moon"></i>';

    lucide.createIcons();

});


// ===============================
// HEART BUTTON
// ===============================

document.querySelectorAll(".heart-btn").forEach(button => {

    button.addEventListener("click", () => {

        button.classList.toggle("active");

        const icon = button.querySelector("svg");

        if (button.classList.contains("active")) {
            icon.setAttribute("fill", "currentColor");
        } else {
            icon.setAttribute("fill", "none");
        }

    });

});


// ===============================
// DATE SETUP
// ===============================

const today = new Date().toISOString().split("T")[0];

document.getElementById("checkIn").min = today;
document.getElementById("checkOut").min = today;

document.getElementById("modalCheckIn").min = today;
document.getElementById("modalCheckOut").min = today;


// ===============================
// CHECK AVAILABILITY
// ===============================

function checkAvailability() {

    const checkIn = document.getElementById("checkIn").value;
    const checkOut = document.getElementById("checkOut").value;
    const guests = document.getElementById("guests").value;

    if (!checkIn || !checkOut) {

        alert("Please select your check-in and check-out dates.");

        return;
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);

    if (end <= start) {

        alert("Check-out date must be after check-in date.");

        return;
    }

    const nights =
        Math.ceil(
            (end - start) /
            (1000 * 60 * 60 * 24)
        );

    alert(
        "✓ Rooms Available!\n\n" +
        "Guests: " + guests + "\n" +
        "Nights: " + nights + "\n\n" +
        "Choose a room below to continue."
    );

    document
        .getElementById("rooms")
        .scrollIntoView({ behavior: "smooth" });

}


// ===============================
// ROOM BOOKING
// ===============================

let selectedPrice = 0;
let selectedRoom = "";

function selectRoom(room, price) {

    selectedRoom = room;
    selectedPrice = price;

    document.getElementById("selectedRoom").textContent =
        room + " — $" + price + " / night";

    const mainCheckIn =
        document.getElementById("checkIn").value;

    const mainCheckOut =
        document.getElementById("checkOut").value;

    if (mainCheckIn) {
        document.getElementById("modalCheckIn").value =
            mainCheckIn;
    }

    if (mainCheckOut) {
        document.getElementById("modalCheckOut").value =
            mainCheckOut;
    }

    updateTotal();

    document
        .getElementById("bookingModal")
        .classList.add("show");

}


// ===============================
// UPDATE TOTAL PRICE
// ===============================

function updateTotal() {

    const checkIn =
        document.getElementById("modalCheckIn").value;

    const checkOut =
        document.getElementById("modalCheckOut").value;

    if (!checkIn || !checkOut) {

        document.getElementById("totalPrice").textContent =
            "$" + selectedPrice;

        return;
    }

    const start = new Date(checkIn);
    const end = new Date(checkOut);

    const nights =
        Math.ceil(
            (end - start) /
            (1000 * 60 * 60 * 24)
        );

    if (nights <= 0) {

        document.getElementById("totalPrice").textContent =
            "$0";

        return;
    }

    const total = nights * selectedPrice;

    document.getElementById("totalPrice").textContent =
        "$" + total;
}


// Update price when dates change
document
    .getElementById("modalCheckIn")
    .addEventListener("change", updateTotal);

document
    .getElementById("modalCheckOut")
    .addEventListener("change", updateTotal);


// ===============================
// CLOSE MODAL
// ===============================

function closeModal() {

    document
        .getElementById("bookingModal")
        .classList.remove("show");

}


// Close when clicking outside modal
document
    .getElementById("bookingModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeModal();
        }

    });


// ===============================
// CONFIRM BOOKING
// ===============================

document
    .getElementById("reservationForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("guestName").value;

        const email =
            document.getElementById("guestEmail").value;

        const checkIn =
            document.getElementById("modalCheckIn").value;

        const checkOut =
            document.getElementById("modalCheckOut").value;

        if (!checkIn || !checkOut) {

            alert("Please select your dates.");

            return;
        }

        const start = new Date(checkIn);
        const end = new Date(checkOut);

        if (end <= start) {

            alert("Check-out must be after check-in.");

            return;
        }

        const nights =
            Math.ceil(
                (end - start) /
                (1000 * 60 * 60 * 24)
            );

        const total = nights * selectedPrice;

        alert(
            "🎉 Reservation Confirmed!\n\n" +
            "Guest: " + name + "\n" +
            "Email: " + email + "\n" +
            "Room: " + selectedRoom + "\n" +
            "Nights: " + nights + "\n" +
            "Total: $" + total + "\n\n" +
            "Thank you for choosing Royal Haven!"
        );

        this.reset();

        closeModal();

    });


// ===============================
// CONTACT FORM
// ===============================

document
    .getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value;

        alert(
            "Thank you, " +
            name +
            "! Your message has been sent successfully."
        );

        this.reset();

    });