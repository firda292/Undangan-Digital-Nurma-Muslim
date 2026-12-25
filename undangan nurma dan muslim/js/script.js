
// =========================================
// KONFIGURASI UNDANGAN
// UBAH BAGIAN INI SESUAI KEBUTUHAN
// =========================================

const CONFIG = {

    weddingDate: "2027-01-21T08:00:00+07:00",

    // Ganti dengan nomor WhatsApp penerima ucapan
    // Contoh: 6281234567890
    whatsappNumber: "6285743375705"

};


// =========================================
// NAMA TAMU OTOMATIS DARI URL
// =========================================

const params = new URLSearchParams(window.location.search);

const guest = params.get("to");

const guestName = document.getElementById("guestName");

if (guest && guestName) {

    guestName.textContent = guest.replace(/\+/g, " ");

}


// =========================================
// BUKA UNDANGAN
// =========================================

const opening = document.getElementById("opening");

const openButton = document.getElementById("openInvitation");

const music = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");

let musicPlaying = false;


openButton.addEventListener("click", async function () {

    opening.classList.add("hidden");

    musicButton.style.display = "block";

    // Memutar musik setelah klik pengguna
    try {

        await music.play();

        musicPlaying = true;

        musicButton.classList.add("playing");

    } catch (error) {

        console.log("Musik belum dapat diputar.");

    }

    setTimeout(function () {

        document.getElementById("mainContent").scrollIntoView({
            behavior: "smooth"
        });

    }, 500);

});


// =========================================
// TOMBOL PLAY / PAUSE MUSIK
// =========================================

musicButton.addEventListener("click", async function () {

    if (musicPlaying) {

        music.pause();

        musicPlaying = false;

        musicButton.classList.remove("playing");

        musicButton.textContent = "♫";

    } else {

        try {

            await music.play();

            musicPlaying = true;

            musicButton.classList.add("playing");

            musicButton.textContent = "♪";

        } catch (error) {

            console.log("Musik tidak dapat diputar.");

        }

    }

});


// =========================================
// COUNTDOWN PERNIKAHAN
// =========================================

const weddingTime = new Date(CONFIG.weddingDate).getTime();


function updateCountdown() {

    const now = Date.now();

    const distance = weddingTime - now;

    if (distance <= 0) {

        ["days", "hours", "minutes", "seconds"].forEach(id => {

            document.getElementById(id).textContent = "00";

        });

        return;

    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );


    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


// =========================================
// UCAPAN MELALUI WHATSAPP
// =========================================

const wishForm = document.getElementById("wishForm");


wishForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("wishName").value.trim();

    const message = document.getElementById("wishMessage").value.trim();


    if (!name || !message) {

        alert("Silakan isi nama dan ucapan terlebih dahulu.");

        return;

    }


    if (!/^62\d{8,15}$/.test(CONFIG.whatsappNumber)) {

        alert("Silakan atur nomor WhatsApp di file script.js terlebih dahulu.");

        return;

    }


    const text =
        `Assalamu'alaikum Norma & Muslim.\n\n` +
        `Nama: ${name}\n` +
        `Ucapan: ${message}\n\n` +
        `Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Aamiin.`;


    const whatsappURL =
        `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;


    window.open(whatsappURL, "_blank", "noopener");

});


// =========================================
// BAGIKAN UNDANGAN
// =========================================

const shareButton = document.getElementById("shareButton");


shareButton.addEventListener("click", async function () {

    const shareURL = window.location.href;

    if (navigator.share) {

        try {

            await navigator.share({

                title: "Undangan Pernikahan Norma & Muslim",

                text: "Dengan hormat, kami mengundang Anda ke pernikahan kami.",

                url: shareURL

            });

        } catch (error) {

            if (error.name !== "AbortError") {

                console.log("Link gagal dibagikan.");

            }

        }

    } else {

        try {

            await navigator.clipboard.writeText(shareURL);

            alert("Link undangan berhasil disalin!");

        } catch (error) {

            prompt("Silakan salin link undangan berikut:", shareURL);

        }

    }

});
