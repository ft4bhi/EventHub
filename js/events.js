
// ==============================
// DARK / LIGHT THEME
// ==============================
const themeToggle = document.getElementById("themeToggle");

// Load saved theme (Dark by default)
let savedTheme = localStorage.getItem("theme") || "dark";

// Apply saved theme
document.body.classList.toggle("light-mode", savedTheme === "light");

function updateButton() {
    if (savedTheme === "dark") {
        themeToggle.textContent = "☀️ Light";
    } else {
        themeToggle.textContent = "🌙 Dark";
    }
}

updateButton();

// Toggle theme
themeToggle.addEventListener("click", () => {

    if (savedTheme === "dark") {
        savedTheme = "light";
    } else {
        savedTheme = "dark";
    }

    localStorage.setItem("theme", savedTheme);

    document.body.classList.toggle("light-mode", savedTheme === "light");

    updateButton();
});

// ==============================
// EVENT DATA
// ==============================

const event = [
    {
        id: 1,
        name: "Web Development Workshop",
        category: "Workshop",
        date: "2026-12-10",
        location: "Main Auditorium",
        description: "Learn HTML, CSS and JavaScript by building a website."
    },
    {
        id: 2,
        name: "Hackathon 2026",
        category: "Technology",
        date: "2026-12-15",
        location: "Computer Lab",
        description: "Build innovative solutions and compete with developers."
    },
    {
        id: 3,
        name: "Coding Competition",
        category: "Competition",
        date: "2026-12-18",
        location: "IT Department",
        description: "Test your programming and problem-solving skills."
    },
    {
        id: 4,
        name: "Music Festival",
        category: "Cultural",
        date: "2026-12-20",
        location: "College Ground",
        description: "Enjoy music, performances and entertainment."
    },
    {
        id: 5,
        name: "AI and Machine Learning Seminar",
        category: "Technology",
        date: "2026-12-22",
        location: "Seminar Hall",
        description: "Explore artificial intelligence and machine learning."
    },
    {
        id: 6,
        name: "Photography Workshop",
        category: "Workshop",
        date: "2026-12-25",
        location: "Arts Block",
        description: "Learn photography techniques and creative editing."
    }
];

// ==============================
// DISPLAY EVENTS
// ==============================

const eventContainer = document.getElementById("eventContainer");

displayEvents = (eventList) => {
    if(!eventContainer) return;

    eventContainer.innerHTML="";

    const noEvent = document.getElementById("noEvents");

    if (eventList.length === 0) {
        noEvent.hidden = false;
        return;
    }

    noEvent.hidden = true;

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

            <button onclick="registerEvent(${event.id})">
                Register Now
            </button>
        `;
        eventContainer.appendChild(eventCard);
        
    });
}

// ==============================
// SEARCH EVENTS
// ==============================

const searchInput = document.getElementById("searchInput");

if (searchInput){
    searchInput.addEventListener("input",filterEvents);
}

// ==============================
// FILTER BY CATEGORY
// ==============================

const categoryFilter = document.getElementById("categoryFilter");

if(categoryFilter){
    categoryFilter.addEventListener("change",filterEvents);
}

// ==============================
// SEARCH + CATEGORY FILTER
// ==============================

const filterEvents = () =>{
    const searchText = searchInput.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filteredEvents = events.filter((event) => {
        const matchesSearch = event.name.toLowerCase().includes(searchText);

        const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });
    displayEvents(filteredEvents);
}

// ==============================
// REGISTER EVENT
// ==============================

function registerEvent(eventId){
    localStorage.setItem("selectedEvent",eventId);
    window.location.href = "registrations.html";
}
// ==============================
// INITIAL DISPLAY
// ==============================

displayEvents(events);