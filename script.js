const dialogRef = document.getElementById('dialog');
const photoRef = document.getElementById('photos');
const bilderTags = [
  "Eine Eisberglandschaft",
  "Eine Stadt in der Nacht",
  "Wolkenbedeckter Himmer",
  "Geld Blaue Blaumeise auf einem Ast",
  "Satelitenbild von einem Tornado",
  "Ein See im Winter mit einem Schneeberg auf der linken Seite",
  "Eine Ente mit einem Braunen Kopf auf dem Wasser",
  "Ein Man in der Nacht auf einem Stein am Strand der mit der Taschenlampe in den Nachthimmel scheint",
  "Ein kleiner weißer Buchfink auf einem Stein guckt in richtung Kamera",
  "Zwei kleine Leoparden Babys auf einem Stein",
  "Schneebedeckte Berglandschaft",
  "Ein Baum mit Schneebedeckt auf dem Schee",
];
const bilderTitel = [
  "Eisberglandschaft",
  "Stadt in der Nacht",
  "Wolkenhimmel",
  "Blaumeise",
  "Tornado",
  "See",
  "Ente",
  "Mann in der Nacht",
  "Buchfink",
  "Leopardenbabys",
  "Berglandschaft",
  "Baum im Schnee",
];

let currentImage = 1;
let maxImages = 12;

function renderPhotos() {

    for (let i = 1; i <= maxImages; i++) {

        photoRef.innerHTML += `
            <div class="photo" onclick="openDialog(${i})">
                <img src="./img/${i}.jpg" alt="${bilderTags[i - 1]}">
            </div>
        `;
    }
}

function openDialog(index) {

    currentImage = index;

    dialogRef.showModal();

    renderDialog();
}

function renderDialog() {

    dialogRef.innerHTML = `
    
        <div class="dialog-content" onclick="event.stopPropagation()">

            <div class="dialog-header">

                <h2>${bilderTitel[currentImage - 1]}</h2>

                <button class="close-btn" onclick="closeDialog()" aria-label="Dialog schließen">
                    <img src="./assets/close.png" alt="">
                </button>

            </div>

            <img class="dialog-image" src="./img/${currentImage}.jpg" alt="${bilderTags[currentImage - 1]}">

            <div class="dialog-bottom">

                <button class="arrow-btn" onclick="previousImage()" aria-label="Vorheriges Bild">
                    <img src="./assets/Button-Left.png" alt="">
                </button>

                <span>${currentImage}/${maxImages}</span>

                <button class="arrow-btn" onclick="nextImage()" aria-label="Nächstes Bild">
                    <img src="./assets/Button-Right.png" alt="">
                </button>

            </div>

        </div>
    `;
}

function nextImage() {

    currentImage++;

    if (currentImage > maxImages) {
        currentImage = 1;
    }

    renderDialog();
}

function previousImage() {

    currentImage--;

    if (currentImage < 1) {
        currentImage = maxImages;
    }

    renderDialog();
}

function closeDialog() {
    dialogRef.close();
}