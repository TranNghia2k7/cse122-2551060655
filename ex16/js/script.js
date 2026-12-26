"use strict";

const STORAGE_KEY = "ex16-todo-tasks";

const DEFAULT_TASKS = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, text: "Làm bài tập CSS Grid", done: false },
    { id: 3, text: "Quay video OBS nộp bài", done: false },
];

const formEl = document.getElementById("todo-form");
const inputEl = document.getElementById("todo-input");
const listEl = document.getElementById("todo-list");
const countEl = document.getElementById("todo-count");

const loadTasks = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return DEFAULT_TASKS.map((task) => ({ ...task }));
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
    } catch {
        // Fallback to default tasks when storage is unavailable
    }
    return DEFAULT_TASKS.map((task) => ({ ...task }));
};

const saveTasks = (tasks) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
        // Ignore storage write errors in restricted modes
    }
};

let tasks = loadTasks();

const updateCounter = () => {
    if (!countEl) return;
    const remaining = tasks.filter((task) => !task.done).length;
    countEl.textContent = `Còn ${remaining} việc chưa hoàn thành`;
};

const renderTasks = () => {
    if (!listEl) return;
    listEl.textContent = "";

    if (tasks.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "todo-empty";
        emptyItem.textContent = "Chưa có công việc nào. Hãy thêm việc mới ở trên!";
        listEl.append(emptyItem);
        updateCounter();
        return;
    }

    const fragment = document.createDocumentFragment();

    tasks.forEach((task) => {
        const item = document.createElement("li");
        item.className = task.done ? "todo-item done" : "todo-item";
        item.dataset.id = String(task.id);

        const checkBtn = document.createElement("button");
        checkBtn.type = "button";
        checkBtn.className = "todo-check o-kiem";
        checkBtn.setAttribute("aria-pressed", String(task.done));
        checkBtn.setAttribute(
            "aria-label",
            task.done ? `Bỏ đánh dấu hoàn thành: ${task.text}` : `Đánh dấu hoàn thành: ${task.text}`
        );

        const textSpan = document.createElement("span");
        textSpan.className = "todo-text ten-viec";
        textSpan.textContent = task.text;

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn-delete nut-xoa";
        deleteBtn.textContent = "Xoá";
        deleteBtn.setAttribute("aria-label", `Xoá công việc: ${task.text}`);

        item.append(checkBtn, textSpan, deleteBtn);
        fragment.append(item);
    });

    listEl.append(fragment);
    updateCounter();
};

const addTask = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    tasks.push({
        id: Date.now(),
        text: trimmed,
        done: false,
    });
    saveTasks(tasks);
    renderTasks();
};

const toggleTask = (taskId) => {
    tasks = tasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task
    );
    saveTasks(tasks);
    renderTasks();
};

const deleteTask = (taskId) => {
    tasks = tasks.filter((task) => task.id !== taskId);
    saveTasks(tasks);
    renderTasks();
};

if (formEl && inputEl) {
    formEl.addEventListener("submit", (event) => {
        event.preventDefault();
        addTask(inputEl.value);
        inputEl.value = "";
        inputEl.focus();
    });
}

if (listEl) {
    listEl.addEventListener("click", (event) => {
        const item = event.target.closest(".todo-item");
        if (!item) return;

        const taskId = Number(item.dataset.id);
        if (event.target.closest(".btn-delete")) {
            deleteTask(taskId);
        } else if (event.target.closest(".todo-check") || event.target.closest(".todo-text")) {
            toggleTask(taskId);
        }
    });
}

renderTasks();
