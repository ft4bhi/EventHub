
// ==============================
// DARK / LIGHT THEME
// ==============================

const themeToggle = document.getElementById("themeToggle");

let savedTheme = localStorage.getItem("theme") || "dark";

document.body.classList.toggle("light-mode", savedTheme === "light");

// Only attach the event if the button exists
if (themeToggle) {
    themeToggle.textContent =
        savedTheme === "dark" ? "☀️ Light" : "🌙 Dark";

    themeToggle.addEventListener("click", () => {
        savedTheme = savedTheme === "dark" ? "light" : "dark";

        localStorage.setItem("theme", savedTheme);

        document.body.classList.toggle(
            "light-mode",
            savedTheme === "light"
        );

        themeToggle.textContent =
            savedTheme === "dark" ? "☀️ Light" : "🌙 Dark";
    });
}


// ==============================
// EVENT DATA
// ==============================

const events = [
    {
        id: 1,
        name: "Web Development Workshop",
        category: "Technical Workshop",
        date: "2026-12-10",
        location: "Main Auditorium",
        fee: 100,
        description: "Learn HTML, CSS and JavaScript by building a website."
    },
    {
        id: 2,
        name: "Hackathon 2026",
        category: "Coding Competition",
        date: "2026-12-15",
        location: "Computer Lab",
        fee: 200,
        description: "Build innovative solutions and compete with developers."
    },
    {
        id: 3,
        name: "Coding Competition",
        category: "Coding Competition",
        date: "2026-12-18",
        location: "IT Department",
        fee: 50,
        description: "Test your programming and problem-solving skills."
    },
    {
        id: 4,
        name: "Music Festival",
        category: "Cultural Event",
        date: "2026-12-20",
        location: "College Ground",
        fee: 150,
        description: "Enjoy music, performances and entertainment."
    },
    {
        id: 5,
        name: "AI and Machine Learning Seminar",
        category: "Seminar",
        date: "2026-12-22",
        location: "Seminar Hall",
        fee: 0,
        description: "Explore artificial intelligence and machine learning."
    },
    {
        id: 6,
        name: "Photography Workshop",
        category: "Technical Workshop",
        date: "2026-12-25",
        location: "Arts Block",
        fee: 100,
        description: "Learn photography techniques and creative editing."
    },
    {
        id: 7,
        name: "Career Guidance Session",
        category: "Career Development",
        date: "2026-12-28",
        location: "Conference Hall",
        fee: 0,
        description: "Learn about career opportunities and interview preparation."
    }
];


// ==============================
// DISPLAY EVENTS
// ==============================

const eventContainer = document.getElementById("eventContainer");
const noEvents = document.getElementById("noEvents");

function displayEvents(eventList) {

    // The homepage does not have an event container
    if (!eventContainer) return;

    eventContainer.innerHTML = "";

    if (eventList.length === 0) {
        if (noEvents) noEvents.hidden = false;
        return;
    }

    if (noEvents) noEvents.hidden = true;

    eventList.forEach((event) => {

        const eventCard = document.createElement("div");

        eventCard.classList.add("event-card");

        eventCard.innerHTML = `
            <span class="event-category">
                ${event.category}
            </span>

            <h2>${event.name}</h2>

            <p>${event.description}</p>

            <p>📅 ${event.date}</p>

            <p>📍 ${event.location}</p>

            <p>💰 ${
                event.fee === 0 ? "Free" : "₹" + event.fee
            }</p>

            <button onclick="viewEvent(${event.id})">
                View Details
            </button>

            <button onclick="registerEvent(${event.id})">
                Register Now
            </button>
        `;

        eventContainer.appendChild(eventCard);
    });
}


// ==============================
// VIEW EVENT DETAILS
// ==============================

function viewEvent(eventId) {

    const selectedEvent = events.find(
        (event) => event.id === eventId
    );

    if (!selectedEvent) return;

    alert(
        "Event: " + selectedEvent.name +
        "\nCategory: " + selectedEvent.category +
        "\nDate: " + selectedEvent.date +
        "\nVenue: " + selectedEvent.location +
        "\nFee: " + (selectedEvent.fee === 0
            ? "Free"
            : "₹" + selectedEvent.fee) +
        "\nDescription: " + selectedEvent.description
    );
}


// ==============================
// SEARCH AND CATEGORY FILTER
// ==============================

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function filterEvents() {

    if (!searchInput || !categoryFilter) return;

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;

    const filteredEvents = events.filter((event) => {

        const matchesSearch = event.name
            .toLowerCase()
            .includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            event.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayEvents(filteredEvents);
}

if (searchInput) {
    searchInput.addEventListener("input", filterEvents);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterEvents);
}


// ==============================
// REGISTER EVENT
// ==============================

function registerEvent(eventId) {

    localStorage.setItem("selectedEvent", eventId);

    window.location.href = "registrations.html";
}


// ==============================
// INITIAL DISPLAY
// ==============================

displayEvents(events);
