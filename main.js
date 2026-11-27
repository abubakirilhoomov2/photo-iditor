
// ELEMENTS
const fileInput = document.getElementById("fileInput");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const slider = document.getElementById("slider");

const filterName = document.getElementById("filterName");
const filterValue = document.getElementById("filterValue");

const placeholder = document.getElementById("placeholder");

const filterButtons = document.querySelectorAll(".filter-btn");


// IMAGE
const image = new Image();

let imageLoaded = false;


// FILTERS
let filters = {
    brightness: 100,
    saturation: 100,
    inversion: 0,
    grayscale: 0
};

let activeFilter = "brightness";

let rotation = 0;
let flipHorizontal = 1;
let flipVertical = 1;


// INPUT - LOAD IMAGE
fileInput.addEventListener("change", function(event) {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {

        image.onload = function() {

            imageLoaded = true;

            canvas.hidden = false;
            placeholder.hidden = true;

            resetEditor();

            drawImage();

        };

        image.src = reader.result;

    };

    reader.readAsDataURL(file);

});


// FILTER BUTTONS
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        filterName.textContent = button.textContent;

        slider.value = filters[activeFilter];

        filterValue.textContent = filters[activeFilter] + "%";

    });

});


// SLIDER
slider.addEventListener("input", function() {

    filters[activeFilter] = Number(slider.value);

    filterValue.textContent = slider.value + "%";

    drawImage();

});


// DRAW IMAGE
function drawImage() {

    if (!imageLoaded) return;

    const width = image.width;
    const height = image.height;

    const sideways = Math.abs(rotation % 180) === 90;

    canvas.width = sideways ? height : width;
    canvas.height = sideways ? width : height;

    ctx.save();

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.translate(canvas.width / 2, canvas.height / 2);

    ctx.rotate(rotation * Math.PI / 180);

    ctx.scale(flipHorizontal, flipVertical);

    ctx.filter = `
        brightness(${filters.brightness}%)
        saturate(${filters.saturation}%)
        invert(${filters.inversion}%)
        grayscale(${filters.grayscale}%)
    `;

    ctx.drawImage(
        image,
        -width / 2,
        -height / 2,
        width,
        height
    );

    ctx.restore();

}


// ROTATE LEFT
document.getElementById("rotateLeft").addEventListener("click", function() {

    rotation -= 90;

    drawImage();

});


// ROTATE RIGHT
document.getElementById("rotateRight").addEventListener("click", function() {

    rotation += 90;

    drawImage();

});


// FLIP HORIZONTAL
document.getElementById("flipHorizontal").addEventListener("click", function() {

    flipHorizontal *= -1;

    drawImage();

});


// FLIP VERTICAL
document.getElementById("flipVertical").addEventListener("click", function() {

    flipVertical *= -1;

    drawImage();

});


// RESET EDITOR
function resetEditor() {

    filters = {
        brightness: 100,
        saturation: 100,
        inversion: 0,
        grayscale: 0
    };

    rotation = 0;

    flipHorizontal = 1;
    flipVertical = 1;

    activeFilter = "brightness";

    slider.value = 100;

    filterName.textContent = "Brightness";
    filterValue.textContent = "100%";

    filterButtons.forEach(function(button) {

        button.classList.remove("active");

        if (button.dataset.filter === "brightness") {
            button.classList.add("active");
        }

    });

}


// RESET BUTTON
document.getElementById("reset").addEventListener("click", function() {

    if (!imageLoaded) return;

    resetEditor();

    drawImage();

});


// SAVE IMAGE
document.getElementById("saveImage").addEventListener("click", function() {

    if (!imageLoaded) {
        alert("Please choose an image first!");
        return;
    }

    const link = document.createElement("a");

    link.download = "edited-image.png";

    link.href = canvas.toDataURL("image/png");

    link.click();

});
