const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container");

generateBtn.addEventListener("click", generatePalette);

paletteContainer.addEventListener("click", function(e) {
    if (e.target.classList.contains("copy-btn")) {
        const hexValue = e.target.previousElementSibling.textContent;
        navigator.clipboard.writeText(hexValue).then(() => {
            showCopySuccess(e.target, hexValue)
        }).catch(err => {
            console.error('Failed to copy: ', err);
        });
    } else if (e.target.classList.contains("color")) {
        const hexValue = e.target.parentElement.querySelector(".hex-value").textContent;
        navigator.clipboard.writeText(hexValue).then(() => {
            showCopySuccess(e.target.nextElementSibling.querySelector(".copy-btn"), hexValue);
        }).catch(err => {
            console.error('Failed to copy: ', err);
        });
    }
});

function generatePalette() {

    const colors = [];

    for(let i = 0; i < 5; i++) {
        colors.push(generateRandomColor());
    }
    updatePaletteDisplay(colors);
}

function generateRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function updatePaletteDisplay(colors) {
    const colorBoxes = document.querySelectorAll(".color-box");

    colorBoxes.forEach((box, index) => {
        box.querySelector(".color").style.backgroundColor = colors[index];
        box.querySelector(".hex-value").textContent = colors[index];
    });
}

function showCopySuccess(target, hexValue) {
    console.log("Color copied to clipboard! Hex Value: " + hexValue);

    target.classList.remove("far", "fa-copy");
    target.classList.add("fas", "fa-check");
    target.style.color = "#48bb78";

    setTimeout(() => {
        target.classList.remove("fas", "fa-check");
        target.classList.add("far", "fa-copy");
        target.style.color = "";
    }, 2000);
}


