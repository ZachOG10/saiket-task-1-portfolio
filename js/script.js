const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successBox = document.getElementById("formSuccess");

function showError(input, message) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    input.nextElementSibling.textContent = message;
}

function showSuccess(input) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
}

function validateName() {
    const value = nameInput.value.trim();

    if (value === "") {
        showError(nameInput, "Please enter your name.");
        return false;
    }
    if (value.length < 2) {
        showError(nameInput, "Your name must be at least 2 characters.");
        return false;
    }

    showSuccess(nameInput);
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
        showError(emailInput, "Please enter your email address.");
        return false;
    }
    if (!pattern.test(value)) {
        showError(emailInput, "Please enter a valid email, like name@example.com.");
        return false;
    }

    showSuccess(emailInput);
    return true;
}

function validateMessage() {
    const value = messageInput.value.trim();

    if (value.length < 10) {
        showError(messageInput, "Your message must be at least 10 characters.");
        return false;
    }

    showSuccess(messageInput);
    return true;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameOk = validateName();
    const emailOk = validateEmail();
    const messageOk = validateMessage();

    if (nameOk && emailOk && messageOk) {
        successBox.classList.remove("d-none");
        form.reset();

        [nameInput, emailInput, messageInput].forEach(function (input) {
            input.classList.remove("is-valid");
        });
    } else {
        successBox.classList.add("d-none");
    }
});

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);