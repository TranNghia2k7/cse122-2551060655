"use strict";

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

const yearEl = document.getElementById("cal-year");
const monthEl = document.getElementById("cal-month");
const dayEl = document.getElementById("cal-day");
const weekdayEl = document.getElementById("cal-weekday");
const greetingEl = document.getElementById("greeting-text");
const errorEl = document.getElementById("form-error");
const formEl = document.getElementById("calendar-form");
const dayInput = document.getElementById("input-day");
const monthInput = document.getElementById("input-month");
const yearInput = document.getElementById("input-year");

const getGreetingByHour = (hour) => {
    if (hour < 12) return "Chào buổi sáng!";
    if (hour < 18) return "Chào buổi chiều!";
    return "Chào buổi tối!";
};

const capitalizeFirst = (text) => {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
};

const renderCalendar = (day, month, year) => {
    const date = new Date(year, month - 1, day);
    const isValidDate =
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;

    if (!isValidDate) {
        if (errorEl) {
            errorEl.textContent = `Ngày ${day}/${month}/${year} không tồn tại trong lịch.`;
        }
        return false;
    }

    if (errorEl) errorEl.textContent = "";
    if (yearEl) yearEl.textContent = String(year);
    if (monthEl) monthEl.textContent = `Tháng ${month}`;
    if (dayEl) dayEl.textContent = String(day);
    if (weekdayEl) weekdayEl.textContent = capitalizeFirst(weekdayFormatter.format(date));
    return true;
};

const initCalendar = () => {
    const now = new Date();
    const todayDay = now.getDate();
    const todayMonth = now.getMonth() + 1;
    const todayYear = now.getFullYear();

    if (greetingEl) {
        greetingEl.textContent = getGreetingByHour(now.getHours());
    }

    if (dayInput) dayInput.value = String(todayDay);
    if (monthInput) monthInput.value = String(todayMonth);
    if (yearInput) yearInput.value = String(todayYear);

    renderCalendar(todayDay, todayMonth, todayYear);

    if (formEl) {
        formEl.addEventListener("submit", (event) => {
            event.preventDefault();

            const day = Number.parseInt(dayInput.value, 10);
            const month = Number.parseInt(monthInput.value, 10);
            const year = Number.parseInt(yearInput.value, 10);

            if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) {
                if (errorEl) errorEl.textContent = "Vui lòng nhập đầy đủ Ngày, Tháng, Năm hợp lệ.";
                return;
            }

            if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
                if (errorEl) errorEl.textContent = "Giá trị nhập nằm ngoài phạm vi hợp lệ (Năm 1900–2100).";
                return;
            }

            renderCalendar(day, month, year);
        });
    }
};

initCalendar();
