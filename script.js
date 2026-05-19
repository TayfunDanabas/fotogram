const dialogRef = document.getElementById('dialog');
const photoRef = document.getElementById('photos');

const imageTags = [
  "Eine Eisberglandschaft",
  "Eine Stadt in der Nacht",
  "Wolkenbedeckter Himmel",
  "Eine Blaumeise auf einem Ast",
  "Satellitenbild von einem Tornado",
  "Ein See im Winter mit einem Schneeberg auf der linken Seite",
  "Eine Ente mit einem braunen Kopf auf dem Wasser",
  "Ein Mann in der Nacht auf einem Stein am Strand mit Taschenlampe",
  "Ein kleiner weißer Buchfink auf einem Stein",
  "Zwei kleine Leopardenbabys auf einem Stein",
  "Schneebedeckte Berglandschaft",
  "Ein Baum im Schnee",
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
  dialogRef.showModal();
  document.body.classList.add("no-scroll");
  renderDialog(i);
}

function renderDialog(i) {
  dialogRef.innerHTML = `
        <div class="dialog-content" onclick="event.stopPropagation()">
            <div class="dialog-header">
                <h2>${imageTitle[i - 1]}</h2>
                <button class="close-btn" onclick="closeDialog()">
                    <img src="./assets/close.png" alt="Schließen">
                </button>
            </div>
            <img 
                class="dialog-image"
                src="./img/${i}.jpg"
                alt="${imageTags[i - 1]}"
            >
            <div class="dialog-bottom">
                <button class="arrow-btn" onclick="previousImage(${i})">
                    <img src="./assets/Button-Left.png" alt="Vorheriges Bild">
                </button>
                <span>${i}/${imageTags.length}</span>
                <button class="arrow-btn" onclick="nextImage(${i})">
                    <img src="./assets/Button-Right.png" alt="Nächstes Bild">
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
  renderDialog(i);
}

function previousImage(i) {
  i--;
  if (i < 1) {
    i = imageTags.length;
  }
  renderDialog(i);
}

function closeDialog() {
  dialogRef.close();
  document.body.classList.remove("no-scroll");
}