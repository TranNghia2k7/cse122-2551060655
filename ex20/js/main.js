"use strict";

const previewImage = document.getElementById("preview-image");
const controlBar = document.querySelector(".control-bar");
const effectStatus = document.getElementById("effect-status");

if (previewImage && controlBar) {
    const effectButtons = Array.from(controlBar.querySelectorAll(".effect-btn"));

    const applyEffect = (selectedButton) => {
        const effectClass = selectedButton.dataset.effect;
        if (!effectClass) return;

        effectButtons.forEach((btn) => {
            const isSelected = btn === selectedButton;
            btn.classList.toggle("is-active", isSelected);
            btn.setAttribute("aria-pressed", String(isSelected));
        });

        previewImage.className = `showcase-image ${effectClass}`;

        if (effectStatus) {
            effectStatus.textContent = `Hiệu ứng đang áp dụng: ${selectedButton.textContent.trim()}`;
        }
    };

    controlBar.addEventListener("click", (event) => {
        const button = event.target.closest(".effect-btn");
        if (!button) return;
        applyEffect(button);
    });

    controlBar.addEventListener("keydown", (event) => {
        const currentIndex = effectButtons.indexOf(document.activeElement);
        if (currentIndex === -1) return;

        let nextIndex = -1;
        if (event.key === "ArrowRight") {
            nextIndex = (currentIndex + 1) % effectButtons.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex = (currentIndex - 1 + effectButtons.length) % effectButtons.length;
        }

        if (nextIndex !== -1) {
            event.preventDefault();
            effectButtons[nextIndex].focus();
            applyEffect(effectButtons[nextIndex]);
        }
    });
}
