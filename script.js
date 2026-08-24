const password = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const suggestion = document.getElementById("suggestion");

function checkPassword() {
    const value = password.value;

    const hasLength = value.length >= 8;
    const has12Length = value.length >= 12;
    const hasUppercase = /[A-Z]/.test(value);
    const hasLowercase = /[a-z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecial = /[^A-Za-z0-9]/.test(value);

    updateCheck("length", hasLength, "At least 8 characters");
    updateCheck("length12", has12Length, "At least 12 characters");
    updateCheck("uppercase", hasUppercase, "Contains uppercase letter");
    updateCheck("lowercase", hasLowercase, "Contains lowercase letter");
    updateCheck("number", hasNumber, "Contains a number");
    updateCheck("special", hasSpecial, "Contains special character");

    let score = 0;

    if (hasLength) score++;
    if (has12Length) score++;
    if (hasUppercase) score++;
    if (hasLowercase) score++;
    if (hasNumber) score++;
    if (hasSpecial) score++;

    document.getElementById("score").textContent =
        "Score: " + score + " / 6";

    if (score <= 2) {
        strengthBar.style.width = "30%";
        strengthText.textContent = "Password Strength: Weak";
        suggestion.textContent =
            "Use uppercase, lowercase, numbers and special characters.";
    }
    else if (score <= 4) {
        strengthBar.style.width = "70%";
        strengthText.textContent = "Password Strength: Medium";
        suggestion.textContent =
            "Add more characters and a special character.";
    }
    else {
        strengthBar.style.width = "100%";
        strengthText.textContent = "Password Strength: Strong";
        suggestion.textContent =
            "Good! Your password is strong.";
    }
}

function updateCheck(id, condition, text) {
    const element = document.getElementById(id);

    if (condition) {
        element.textContent = "✅ " + text;
    } else {
        element.textContent = "❌ " + text;
    }
}

function togglePassword() {
    const button = document.querySelector(".password-box button");

    if (password.type === "password") {
        password.type = "text";
        button.textContent = "Hide";
    } else {
        password.type = "password";
        button.textContent = "Show";
    }
}