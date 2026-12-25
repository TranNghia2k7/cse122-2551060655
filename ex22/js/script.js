"use strict";

const STORAGE_KEY = "ex22-theme";
const toggleButton = document.getElementById("theme-toggle");
const statusText = document.getElementById("theme-status");

const readStoredTheme = () => {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
};

const saveTheme = (theme) => {
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // Ignore storage errors in restricted browsing contexts
    }
};

const applyTheme = (isDark) => {
    document.body.classList.toggle("toi", isDark);

    if (toggleButton) {
        toggleButton.setAttribute("aria-checked", String(isDark));
        toggleButton.title = isDark
            ? "Chuyển sang chế độ Sáng"
            : "Chuyển sang chế độ Tối";
    }

    if (statusText) {
        statusText.textContent = isDark
            ? "Đây là giao diện ở chế độ TỐI (đang bật)."
            : "Đây là giao diện ở chế độ SÁNG (đang bật).";
    }
};

const initTheme = () => {
    const savedTheme = readStoredTheme();

    if (savedTheme === "dark") {
        applyTheme(true);
    } else if (savedTheme === "light") {
        applyTheme(false);
    } else {
        applyTheme(document.body.classList.contains("toi"));
    }

    if (toggleButton) {
        toggleButton.addEventListener("click", () => {
            const nextIsDark = !document.body.classList.contains("toi");
            applyTheme(nextIsDark);
            saveTheme(nextIsDark ? "dark" : "light");
        });
    }

    if (window.matchMedia) {
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleSystemThemeChange = (event) => {
            if (!readStoredTheme()) {
                applyTheme(event.matches);
            }
        };

        if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener("change", handleSystemThemeChange);
        } else if (mediaQuery.addListener) {
            mediaQuery.addListener(handleSystemThemeChange);
        }
    }
};

initTheme();
