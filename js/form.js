// =========================================================
// form.js - "Share a Recipe" form validation
// - Validates on submit (preventDefault stops the page reload)
// - Shows each error next to its field
// - Re-checks a field while the user types (input event)
// - Shows a success message when everything is valid
// =========================================================

const recipeForm = document.getElementById("recipe-form");
const successMessage = document.getElementById("form-success");
const formFields = recipeForm.querySelectorAll("input, select, textarea");

// Returns an error message for a field, or "" if the field is valid.
// Uses the browser's built-in rules from the HTML (required, minlength, type="email").
function getErrorMessage(field) {
  if (field.required && field.value.trim() === "") {
    return "This field is required.";
  }
  if (field.validity.typeMismatch && field.type === "email") {
    return "Please enter a valid email address.";
  }
  if (field.minLength > 0 && field.value.trim().length < field.minLength) {
    return `Please enter at least ${field.minLength} characters.`;
  }
  return "";
}

function showFieldError(field, message) {
  const errorElement = document.getElementById(`${field.id}-error`);
  errorElement.textContent = message;
  const hasError = message !== "";
  field.classList.toggle("invalid", hasError);
  field.setAttribute("aria-invalid", String(hasError));
}

// Checks one field and shows/clears its error. Returns true if valid.
function validateField(field) {
  const message = getErrorMessage(field);
  showFieldError(field, message);
  return message === "";
}

recipeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.hidden = true;

  let firstInvalidField = null;
  formFields.forEach((field) => {
    const isValid = validateField(field);
    if (!isValid && !firstInvalidField) {
      firstInvalidField = field;
    }
  });

  if (firstInvalidField) {
    firstInvalidField.focus();
    return;
  }

  // No backend: we only confirm to the user. textContent keeps user input safe.
  const userName = recipeForm.elements.name.value.trim();
  successMessage.textContent = `Thanks, ${userName}! Your recipe was received.`;
  successMessage.hidden = false;
  recipeForm.reset();
});

// Live feedback: once a field has shown an error, re-check it as the user types.
formFields.forEach((field) => {
  field.addEventListener("input", () => {
    if (field.classList.contains("invalid")) {
      validateField(field);
    }
  });
});
