function openLetter() {
    const letter = document.getElementById("letter");

    if (!letter) {
        alert("Surat tidak ditemukan!");
        return;
    }

    if (getComputedStyle(letter).display === "none") {
        letter.style.display = "block";
    } else {
        letter.style.display = "none";
    }
}