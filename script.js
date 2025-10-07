const generateBtn = document.getElementById("generate-btn");

generateBtn.addEventListener("click", generatePalette);

document.querySelectorAll('.color-box').forEach(item => {
    item.addEventListener('click', async () => {

        const hexSpan = item.querySelector('.hex-value');
        const hexText = hexSpan.textContent;

        try {
            await navigator.clipboard.writeText(hexText);
            console.log('Copied to clipboard:', hexText);
        } catch (err) {
            e.error('Clipboard write failed, fallback:', err);
            return;
        }
        showCopySuccess(item);
    });
});

function showCopySuccess(item) {
    const copyIcon = item.querySelector('.copy-btn');

    copyIcon.classList.remove("far", "fa-copy");
    copyIcon.classList.add("fas", "fa-check");

    copyIcon.style.color = "#48bb78";

    setTimeout(() => {
        copyIcon.classList.remove("fas", "fa-check");
        copyIcon.classList.add("far", "fa-copy");
        copyIcon.style.color = "";
    }, 2000);
}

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

generatePalette();

