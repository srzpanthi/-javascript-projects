/** Html Elements */

const form = document.querySelector("#password_form");
const passwordInput = document.querySelector("#password");
const lengthInput = document.querySelector("#length");

const lengthValue = document.querySelector("#length_value");
const lowerCase = document.querySelector("#lowercase");
const upperCase = document.querySelector("#uppercase");
const numbers = document.querySelector("#numbers");
const symbols = document.querySelector("#symbols");
const copyButton = document.querySelector("#copy");
const message = document.querySelector("#message");

/*Character sets */
const characterSets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=",
};

/*Update password length */
lengthInput.addEventListener("input", function () {
  lengthValue.textContent = lengthInput.value;
});

/*Get selected value */
function getSelectedCharacters() {
  let characters = "";
  if (upperCase.checked) {
    characters += characterSets.uppercase;
  }

  if (lowerCase.checked) {
    characters += characterSets.lowercase;
  }

  if (numbers.checked) {
    characters += characterSets.numbers;
  }

  if (symbols.checked) {
    characters += characterSets.symbols;
  }

  return characters;
}

/* Generate random password */

function generatePassword(length, characters) {
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }

  return password;
}

/* Handle form submission */

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const length = Number(lengthInput.value);
  const characters = getSelectedCharacters();

  // validate password length
  if (!Number.isInteger(length) || length < 8 || length > 32) {
    message.textContent = "choose a number  between 8 and 32";
    message.className = "error";
    passwordInput.value = "";
    copyButton.disabled = true;
    return;
  }

  /* Validate password selection */
  if (characters.length === 0) {
    message.textContent = "Please select at least one value";
    message.className = "error";
    passwordInput.value = "";
    copyButton.disabled = true;
    return;
  }

  /* Generate and display password */

  passwordInput.value = generatePassword(length, characters);
  copyButton.disabled = false;
  message.textContent = "password generated successfully";

  message.className = "success";
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(passwordInput.value);
    message.textContent = "password copied successfully";
    message.className="success";
  } catch {
    message.textContent = "Unable to copy, please copy manually";
    message.className="error";
  }
});
