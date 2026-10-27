const form = document.querySelector("#enquiry-form");
const formStatus = document.querySelector("#form-status");

const fields = [
    document.querySelector("#name"),
    document.querySelector("#email"),
    document.querySelector("#trail-length"),
    document.querySelector("#message")
];

const timers = new Map();

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedTrailLengths = new Set(["short", "medium", "long"]);

// Return an error message, or an empty string for a valid field.
function getErrorMessage(field) {
    const value = field.value.trim();

    switch (field.name) {
        case "name":
            return value === ""
                ? "Enter your name."
                : "";

        case "email":
            if (value === "") {
                return "Enter your email address.";
            }

            return emailPattern.test(value)
                ? ""
                : "Enter a valid email address, such as name@example.com.";

        case "trailLength":
            return allowedTrailLengths.has(value)
                ? ""
                : "Select your preferred trail length.";

        case "message":
            if (value === "") {
                return "Enter a message.";
            }

            return field.value.length <= 500
                ? ""
                : "Your message must contain 500 characters or fewer.";

        default:
            return "";
    }
}

// Show the field error and update its accessibility state.
function validateField(field) {
    const errorElement = document.querySelector(`#${field.id}-error`);
    const errorMessage = getErrorMessage(field);

    field.setAttribute(
        "aria-invalid",
        errorMessage === "" ? "false" : "true"
    );

    errorElement.textContent = errorMessage;

    return errorMessage === "";
}

// Update the shared live region with the currently displayed errors.
function announceErrors() {
    const messages = fields
        .map((field) => {
            const errorElement = document.querySelector(
                `#${field.id}-error`
            );

            return errorElement.textContent;
        })
        .filter((message) => message !== "");

    const announcement = messages.length > 0
        ? `Please correct the following: ${messages.join(" ")}`
        : "";

    // Avoid repeating an unchanged announcement.
    if (formStatus.textContent !== announcement) {
        formStatus.textContent = announcement;
    }

    formStatus.classList.toggle(
        "contact-form__status--error",
        messages.length > 0
    );
}

// Sanitize this demo's output by encoding HTML-sensitive characters.
// This is HTML entity encoding, not a universal HTML sanitizer.
function sanitizeText(value) {
    const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };

    return String(value)
        .trim()
        .replace(/[&<>"']/g, (character) => entities[character]);
}

// Validate after the user pauses typing for approximately 300 ms.
form.addEventListener("input", (event) => {
    const field = event.target;

    if (!fields.includes(field)) {
        return;
    }

    clearTimeout(timers.get(field));

    const timer = setTimeout(() => {
        validateField(field);
        announceErrors();
        timers.delete(field);
    }, 300);

    timers.set(field, timer);
});

// Handle submission without reloading the page.
form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Cancel pending input validation before validating everything.
    timers.forEach((timer) => clearTimeout(timer));
    timers.clear();

    let firstInvalidField = null;

    fields.forEach((field) => {
        const isValid = validateField(field);

        if (!isValid && firstInvalidField === null) {
            firstInvalidField = field;
        }
    });

    if (firstInvalidField !== null) {
        announceErrors();
        firstInvalidField.focus();
        return;
    }

    // Collect the form data using the required assessment syntax.
    const data = Object.fromEntries(new FormData(form).entries());

    // Encode HTML-sensitive characters before logging the demo data.
    Object.keys(data).forEach((key) => {
        data[key] = sanitizeText(data[key]);
    });

    console.log(JSON.stringify(data, null, 2));

    formStatus.classList.remove("contact-form__status--error");

    formStatus.textContent =
        "Enquiry validated. Your details were logged to the browser console. " +
        "No message has been sent.";
});