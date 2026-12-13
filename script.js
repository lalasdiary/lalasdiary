
const DEFAULT_NAME = "CMA INTER";
const DEFAULT_DATE = "2027-06-10";

let eventName = localStorage.getItem("eventName") || DEFAULT_NAME;
let eventDate = localStorage.getItem("eventDate") || DEFAULT_DATE;

const nameInput = document.getElementById("nameInput");
const dateInput = document.getElementById("dateInput");

function displaySettings() {
    document.getElementById("eventName").textContent = eventName;
    document.getElementById("eventDate").textContent =
        formatDate(eventDate);

    nameInput.value = eventName;
    dateInput.value = eventDate;
}

function formatDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);

    const date = new Date(year, month - 1, day);

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    }).toUpperCase();
}

function updateCountdown() {
    const [year, month, day] = eventDate.split("-").map(Number);

    const target = new Date(year, month - 1, day);
    const now = new Date();

    const difference = target.getTime() - now.getTime();

    if (difference <= 0) {
        document.getElementById("days").textContent = "000";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.getElementById("message").textContent =
            "Your special day has arrived!";

        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent =
        String(days).padStart(3, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

    document.getElementById("message").textContent =
        "Every second counts. Keep going!";
}

document.getElementById("saveButton").addEventListener("click", () => {
    const newName = nameInput.value.trim();
    const newDate = dateInput.value;

    if (!newName || !newDate) {
        alert("Please enter an event name and target date.");
        return;
    }

    const [year, month, day] = newDate.split("-").map(Number);
    const selectedDate = new Date(year, month - 1, day);

    if (
        selectedDate.getFullYear() !== year ||
        selectedDate.getMonth() !== month - 1 ||
        selectedDate.getDate() !== day
    ) {
        alert("Please select a valid date.");
        return;
    }

    if (selectedDate.getTime() < new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        new Date().getDate()
    ).getTime()) {
        alert("Please select today or a future date.");
        return;
    }

    eventName = newName;
    eventDate = newDate;

    localStorage.setItem("eventName", eventName);
    localStorage.setItem("eventDate", eventDate);

    displaySettings();
    updateCountdown();

    alert("Your countdown has been saved!");
});

document.getElementById("resetButton").addEventListener("click", () => {
    eventName = DEFAULT_NAME;
    eventDate = DEFAULT_DATE;

    localStorage.removeItem("eventName");
    localStorage.removeItem("eventDate");

    displaySettings();
    updateCountdown();
});

displaySettings();
updateCountdown();

setInterval(updateCountdown, 1000);
