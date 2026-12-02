
// Mengambil elemen HTML
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

// Membuka dan menutup navbar
menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("open");

    // Mengecek kondisi menu
    const menuTerbuka = navbar.classList.contains("open");

    // Mengubah ikon hamburger
    menuBtn.textContent = menuTerbuka ? "✕" : "☰";

    // Mengubah informasi aksesibilitas
    menuBtn.setAttribute(
        "aria-expanded",
        menuTerbuka
    );

});

// =================================
// HEADER SHRINK SAAT DI-SCROLL
// =================================

const header = document.querySelector("#siteHeader");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


/* =====================================
   VIDEO INTRO PROFIL SEKOLAH
===================================== */

const videoProfil = document.querySelector("#videoProfil");
const fotoProfil = document.querySelector("#fotoProfil");

if (videoProfil && fotoProfil) {

    // Ketika video selesai diputar
    videoProfil.addEventListener("ended", () => {

        // Sembunyikan video
        videoProfil.hidden = true;

        // Tampilkan foto sekolah
        fotoProfil.hidden = false;

    });

    // Jika video gagal dimuat, tampilkan foto
    videoProfil.addEventListener("error", () => {

        videoProfil.hidden = true;
        fotoProfil.hidden = false;

    });

}
