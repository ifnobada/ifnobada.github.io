/* =========================
   ELEMENT
========================= */

const envelope = document.getElementById("envelope");
const opening = document.getElementById("opening");
const letterPage = document.getElementById("letterPage");

const musicButton = document.getElementById("musicButton");
const musicStatus = document.getElementById("musicStatus");
const bgMusic = document.getElementById("bgMusic");

const backButton = document.getElementById("backButton");


/* =========================
   BUKA SURAT
========================= */

envelope.addEventListener("click", function () {

    // Animasi mengecil
    envelope.style.transform = "scale(0.8)";

    setTimeout(() => {

        // Hilangkan halaman pembuka
        opening.style.display = "none";

        // Tampilkan surat
        letterPage.classList.remove("hidden");

        // Scroll ke atas
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 500);

});


/* =========================
   TOMBOL BACA LAGI
========================= */

backButton.addEventListener("click", function () {

    letterPage.classList.add("hidden");

    opening.style.display = "flex";

    envelope.style.transform = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   MUSIK
========================= */

let musicPlaying = false;

musicButton.addEventListener("click", function () {

    if (!musicPlaying) {

        bgMusic.play()
            .then(() => {

                musicPlaying = true;

                musicButton.innerHTML = "🔊";

                showMusicStatus("Musiknya menyala 💕");

            })
            .catch(() => {

                showMusicStatus(
                    "Masukkan file musik.mp3 dulu 🎵"
                );

            });

    } else {

        bgMusic.pause();

        musicPlaying = false;

        musicButton.innerHTML = "🎵";

        showMusicStatus("Musiknya dimatikan 💗");

    }

});


/* =========================
   STATUS MUSIK
========================= */

function showMusicStatus(text) {

    musicStatus.innerText = text;

    musicStatus.classList.add("show");

    setTimeout(() => {

        musicStatus.classList.remove("show");

    }, 2500);

}


/* =========================
   EFEK KLIK HATI
========================= */

document.addEventListener("click", function (event) {

    // Jangan membuat efek terlalu banyak
    if (
        event.target === musicButton ||
        event.target === envelope
    ) {
        return;
    }

    createHeart(
        event.clientX,
        event.clientY
    );

});


function createHeart(x, y) {

    const heart = document.createElement("div");

    heart.innerHTML =
        ["💗", "💕", "💖", "🌸"][

            Math.floor(
                Math.random() * 4
            )

        ];

    heart.style.position = "fixed";

    heart.style.left = x + "px";

    heart.style.top = y + "px";

    heart.style.fontSize =
        (15 + Math.random() * 15) + "px";

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "999";

    document.body.appendChild(heart);


    heart.animate(

        [
            {
                transform: "translateY(0) scale(1)",
                opacity: 1
            },

            {
                transform:
                    "translateY(-100px) scale(1.5)",
                opacity: 0
            }
        ],

        {
            duration: 1000,
            easing: "ease-out"
        }

    );


    setTimeout(() => {

        heart.remove();

    }, 1000);

}


/* =========================
   FOTO CLICK EFFECT
========================= */

const photos =
    document.querySelectorAll(".photo-card");

photos.forEach((photo) => {

    photo.addEventListener("click", function () {

        photo.classList.toggle("selected");

    });

});