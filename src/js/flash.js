// FLASH DEALS COUNTDOWN

let countdownTime = (3 * 60 * 60) + (6 * 60) + 23;

function updateCountdown() {

    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (!hoursElement || !minutesElement || !secondsElement) {
        console.error("Flash countdown HTML elements not found!");
        return;
    }

    const timer = setInterval(() => {

        if (countdownTime <= 0) {
            clearInterval(timer);
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";
            return;
        }

        countdownTime--;

        const hours = Math.floor(countdownTime / 3600);
        const minutes = Math.floor((countdownTime % 3600) / 60);
        const seconds = countdownTime % 60;

        hoursElement.textContent = String(hours).padStart(2, "0");
        minutesElement.textContent = String(minutes).padStart(2, "0");
        secondsElement.textContent = String(seconds).padStart(2, "0");

    }, 1000);
}

updateCountdown();