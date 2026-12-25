"use strict";

const digitElements = {
    hourTens: document.getElementById("hour-tens"),
    hourOnes: document.getElementById("hour-ones"),
    minTens: document.getElementById("min-tens"),
    minOnes: document.getElementById("min-ones"),
    secTens: document.getElementById("sec-tens"),
    secOnes: document.getElementById("sec-ones"),
};

const colonElements = [
    document.getElementById("colon-hm"),
    document.getElementById("colon-ms"),
];

const clockTextEl = document.getElementById("clock-text");
const greetingBoxEl = document.getElementById("greeting-box");

const getGreeting = (hour) => {
    if (hour < 12) return "Chào buổi sáng!";
    if (hour < 18) return "Chào buổi chiều!";
    return "Chào buổi tối!";
};

const setDigitImage = (imgEl, digit) => {
    if (!imgEl) return;
    const expectedSrc = `images/0${digit}.gif`;
    if (imgEl.getAttribute("src") !== expectedSrc) {
        imgEl.setAttribute("src", expectedSrc);
        imgEl.setAttribute("alt", String(digit));
    }
};

const padTwo = (value) => String(value).padStart(2, "0");

const updateClock = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    setDigitImage(digitElements.hourTens, Math.floor(hours / 10));
    setDigitImage(digitElements.hourOnes, hours % 10);
    setDigitImage(digitElements.minTens, Math.floor(minutes / 10));
    setDigitImage(digitElements.minOnes, minutes % 10);
    setDigitImage(digitElements.secTens, Math.floor(seconds / 10));
    setDigitImage(digitElements.secOnes, seconds % 10);

    const isDim = seconds % 2 === 1;
    colonElements.forEach((colonEl) => {
        if (colonEl) {
            colonEl.classList.toggle("is-dim", isDim);
        }
    });

    if (clockTextEl) {
        clockTextEl.textContent = `${padTwo(hours)}:${padTwo(minutes)}:${padTwo(seconds)}`;
    }

    if (greetingBoxEl) {
        greetingBoxEl.textContent = getGreeting(hours);
    }
};

updateClock();
setInterval(updateClock, 1000);
