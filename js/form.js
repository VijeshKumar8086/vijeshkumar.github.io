// Form module: contact form validation (runs in the browser only).
const MAX_MESSAGE = 300;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Named export: a pure function that returns an error message for each field.
export const validateForm = ({ name, email, message }) => ({
    name: name.length < 2 ? "Name must contain at least 2 characters." : "",
    email: !EMAIL_REGEX.test(email) ? "Enter a valid email address." : "",
    message: message.length < 10 ? "Message must contain at least 10 characters."
        : message.length > MAX_MESSAGE ? `Message must be ${MAX_MESSAGE} characters or fewer.` : ""
});

const setError = (id, message) => {
    const input = document.getElementById(id);
    document.getElementById(`${id}Error`).textContent = message;

    if (message !== "") {
        input.classList.add("invalid");
    } else {
        input.classList.remove("invalid");
    }
};

// Default export: sets up the form.
export default function initContactForm() {
    const form = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const messageBox = document.getElementById("message");
    const messageCount = document.getElementById("messageCount");

    messageBox.addEventListener("input", () => {
        messageCount.textContent = `${messageBox.value.length} / ${MAX_MESSAGE}`;
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const values = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            message: messageBox.value.trim()
        };

        const errors = validateForm(values);
        Object.entries(errors).forEach(([id, error]) => setError(id, error));

        const hasError = Object.values(errors).some(error => error !== "");

        if (hasError) {
            formStatus.textContent = "Please correct the highlighted fields.";
            formStatus.className = "form-status failed";
            return;
        }

        formStatus.textContent = "✓ Form validated successfully.";
        formStatus.className = "form-status success";
        form.reset();
        messageCount.textContent = `0 / ${MAX_MESSAGE}`;
    });
}
