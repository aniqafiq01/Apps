
const surahGrid = document.getElementById("surah-grid");
const backToChoicesBtn = document.getElementById("back-to-choices");

if (backToChoicesBtn) {
    backToChoicesBtn.addEventListener("click", () => {
        window.location.href = "../surahmenu.html";
    });
}