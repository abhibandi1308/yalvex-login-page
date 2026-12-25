const form = document.getElementById("register-form");
const formView = document.getElementById("form-view");
const successView = document.getElementById("success-view");
const nameInput = document.getElementById("full-name");
const userNameText = document.getElementById("user-name");
const resetBtn = document.getElementById("reset-btn");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const enteredName = nameInput.value.trim();
    userNameText.textContent = enteredName || "there";

    formView.hidden = true;
    successView.hidden = false;
});

resetBtn.addEventListener("click", () => {
    form.reset();
    successView.hidden = true;
    formView.hidden = false;
    nameInput.focus();
});
