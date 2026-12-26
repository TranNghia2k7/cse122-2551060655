"use strict";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const formEl = document.getElementById("register-form");
const statusEl = document.getElementById("form-status");

const fields = {
    fullName: {
        input: document.getElementById("full-name"),
        msg: document.getElementById("full-name-msg"),
    },
    email: {
        input: document.getElementById("email"),
        msg: document.getElementById("email-msg"),
    },
    password: {
        input: document.getElementById("password"),
        msg: document.getElementById("password-msg"),
    },
    confirmPassword: {
        input: document.getElementById("confirm-password"),
        msg: document.getElementById("confirm-password-msg"),
    },
};

const setFieldState = (field, isValid, message) => {
    if (!field.input || !field.msg) return;

    field.input.classList.toggle("is-valid", isValid);
    field.input.classList.toggle("ok", isValid);
    field.input.classList.toggle("is-invalid", !isValid);
    field.input.classList.toggle("loi", !isValid);
    field.input.setAttribute("aria-invalid", String(!isValid));

    field.msg.classList.toggle("is-valid", isValid);
    field.msg.classList.toggle("ok", isValid);
    field.msg.classList.toggle("is-invalid", !isValid);
    field.msg.classList.toggle("loi", !isValid);
    field.msg.textContent = isValid ? "✓ Hợp lệ" : `✗ ${message}`;
};

const validateFullName = () => {
    const value = fields.fullName.input.value.trim();
    if (!value) {
        setFieldState(fields.fullName, false, "Họ và tên không được để trống");
        return false;
    }
    if (value.length < 2) {
        setFieldState(fields.fullName, false, "Họ và tên phải có ít nhất 2 ký tự");
        return false;
    }
    setFieldState(fields.fullName, true, "");
    return true;
};

const validateEmail = () => {
    const value = fields.email.input.value.trim();
    if (!value) {
        setFieldState(fields.email, false, "Email không được để trống");
        return false;
    }
    if (!value.includes("@")) {
        setFieldState(fields.email, false, "Email không hợp lệ (thiếu ký tự @)");
        return false;
    }
    const domain = value.split("@")[1] || "";
    if (!domain || !domain.includes(".")) {
        setFieldState(fields.email, false, "Email không hợp lệ (thiếu tên miền)");
        return false;
    }
    if (!EMAIL_PATTERN.test(value)) {
        setFieldState(fields.email, false, "Định dạng email không hợp lệ");
        return false;
    }
    setFieldState(fields.email, true, "");
    return true;
};

const validatePassword = () => {
    const value = fields.password.input.value;
    if (value.length < 6) {
        setFieldState(fields.password, false, "Mật khẩu phải có ít nhất 6 ký tự");
        return false;
    }
    setFieldState(fields.password, true, "");
    return true;
};

const validateConfirmPassword = () => {
    const value = fields.confirmPassword.input.value;
    const passwordValue = fields.password.input.value;

    if (!value) {
        setFieldState(fields.confirmPassword, false, "Vui lòng nhập lại mật khẩu");
        return false;
    }
    if (value !== passwordValue) {
        setFieldState(fields.confirmPassword, false, "Mật khẩu xác nhận không khớp");
        return false;
    }
    setFieldState(fields.confirmPassword, true, "");
    return true;
};

const setFormStatus = (isValid, text) => {
    if (!statusEl) return;
    statusEl.classList.toggle("is-valid", isValid);
    statusEl.classList.toggle("is-invalid", !isValid);
    statusEl.textContent = text;
};

if (fields.fullName.input) {
    fields.fullName.input.addEventListener("input", validateFullName);
}

if (fields.email.input) {
    fields.email.input.addEventListener("input", validateEmail);
}

if (fields.password.input) {
    fields.password.input.addEventListener("input", () => {
        validatePassword();
        if (fields.confirmPassword.input && fields.confirmPassword.input.value) {
            validateConfirmPassword();
        }
    });
}

if (fields.confirmPassword.input) {
    fields.confirmPassword.input.addEventListener("input", validateConfirmPassword);
}

if (formEl) {
    formEl.addEventListener("submit", (event) => {
        event.preventDefault();

        const validName = validateFullName();
        const validEmail = validateEmail();
        const validPass = validatePassword();
        const validConfirm = validateConfirmPassword();

        if (validName && validEmail && validPass && validConfirm) {
            setFormStatus(true, "✓ Đăng ký thành công! Toàn bộ dữ liệu hợp lệ.");
        } else {
            setFormStatus(false, "Vui lòng kiểm tra lại các trường báo lỗi ở trên.");
            const firstInvalid = formEl.querySelector("input.is-invalid");
            if (firstInvalid) firstInvalid.focus();
        }
    });
}
