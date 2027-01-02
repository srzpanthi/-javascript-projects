const generateButton = document.querySelector("#generate-btn");
const paletteContainer = document.querySelector(".palette-container");
const copyButton = document.querySelector(".copy-btn");

generateButton.addEventListener("click", generatePalette);
paletteContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("copy-btn")) {
    const hexValue = e.target.previousElementSibling.textContent;
    navigator.clipboard
      .writeText(hexValue)
      .then(() => showCopySuccess())
      .catch((err) => alert(err));
  } else if (e.target.classList.contains("color")) {
    const hexValue =
      e.target.nextElementSibling.querySelector(".hex-value").textContent;
    navigator.clipboard
      .writeText(hexValue)
      .then(() => showCopySuccess())
      .catch((err) => alert(err));
  }
});
function generatePalette() {
  let colors = [];
  for (let i = 0; i < 5; i++) {
    colors.push(generateRandomColors());
  }
  updatePaletteDisplay(colors);

  function generateRandomColors() {
    let letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }
}

function updatePaletteDisplay(colors) {
  const colorBoxes = document.querySelectorAll(".color-box");
  colorBoxes.forEach((box, index) => {
    const color = colors[index];
    const hexValue = box.querySelector(".hex-value");
    const colorDiv = box.querySelector(".color");

    colorDiv.style.backgroundColor = color;
    hexValue.textContent = color;
  });
}

function showCopySuccess() {
  copyButton.classList.remove("far", "fa-copy");
  copyButton.classList.add("fas", "fa-check");
  copyButton.style.backgroundColor = "#48bb78";
  setTimeout(() => {
    copyButton.classList.remove("fas", "fa-check");
    copyButton.classList.add("far", "fa-copy");
    copyButton.style.backgroundColor = "";
  }, 1500);
}

generatePalette();
