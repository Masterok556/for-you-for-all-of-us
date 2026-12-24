
const countdown = document.getElementById("countdown");
const countdownContainer = document.getElementById("countdown-container");

const celebration = document.getElementById("celebration");
const clock = document.getElementById("clock");

const targetTime = new Date(2026, 11, 29, 0, 0, 0).getTime();

let timer;

function showNewYear() {
    clearInterval(timer);

    countdownContainer.classList.add("hidden");

    setTimeout(() => {
        countdownContainer.style.display = "none";

        celebration.classList.add("active");
        clock.classList.add("celebrating");
    }, 700);

    document.getElementById("date").textContent = "29 DECEMBER 2026";
}

function updateCountdown() {
    const difference = targetTime - Date.now();

    if (difference <= 0) {
        countdown.textContent = "00:00:00:00";
        showNewYear();
        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    countdown.textContent = [days, hours, minutes, seconds]
        .map(value => String(value).padStart(2, "0"))
        .join(":");
}

updateCountdown();

timer = setInterval(updateCountdown, 1000);
