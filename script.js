const dialogRef = document.getElementById('dialog');
const photoRef = document.getElementById('photos');

const imageTags = [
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

const imageTitle = [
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

function renderPhotos() {
    for (let i = 1; i <= imageTags.length; i++) {
        photoRef.innerHTML += `
      <div class="photo" onclick="openDialog(${i})">
        <img src="./img/${i}.jpg" alt="${imageTags[i - 1]}">
      </div>
    `;
    }
}

function openDialog(i) {
    currentImage = i;
    dialogRef.showModal();

    document.body.classList.add("no-scroll");

    renderDialog();
}

function renderDialog() {
    dialogRef.innerHTML = `
    <div class="dialog-content" onclick="event.stopPropagation()">

      <div class="dialog-header">
        <h2>${imageTitle[currentImage - 1]}</h2>

        <button class="close-btn" onclick="closeDialog()">
          <img src="./assets/close.png" alt="">
        </button>
      </div>

      <img class="dialog-image"
           src="./img/${currentImage}.jpg"
           alt="${imageTags[currentImage - 1]}">

      <div class="dialog-bottom">

        <button class="arrow-btn" onclick="previousImage(currentImage)">
          <img src="./assets/Button-Left.png" alt="">
        </button>

        <span>${currentImage}/${imageTags.length}</span>

        <button class="arrow-btn" onclick="nextImage(currentImage)">
          <img src="./assets/Button-Right.png" alt="">
        </button>

      </div>

    </div>
  `;
}

function nextImage(i) {
    i++;

    if (i > imageTags.length) {
        i = 1;
    }

    currentImage = i;
    renderDialog();
}

function previousImage(i) {
    i--;

    if (i < 1) {
        i = imageTags.length;
    }

    currentImage = i;
    renderDialog();
}

function closeDialog() {
    dialogRef.close();

    document.body.classList.remove("no-scroll");

}