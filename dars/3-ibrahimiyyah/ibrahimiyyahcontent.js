let currentPageNum = 1;
const totalPages = 7;
const mainMenuUrl = "./ibrahimiyyahchoice.html";
const transitionMs = 240;
let isTransitioning = false;

const prevBtn = document.getElementById("prev-page-btn");
const nextBtn = document.getElementById("next-page-btn");

function goToMainMenu() {
    window.location.href = mainMenuUrl;
}

function showPage(targetPageNum, animate = true) {
    const targetPage = document.getElementById("lesson-content-page" + targetPageNum);
    if (!targetPage) return;

    const currentPage = document.getElementById("lesson-content-page" + currentPageNum);

    if (!animate || !currentPage || currentPage === targetPage) {
        for (let i = 1; i <= totalPages; i++) {
            const page = document.getElementById("lesson-content-page" + i);
            if (page) {
                page.classList.remove("is-entering", "is-leaving");
                page.style.display = (i === targetPageNum) ? "flex" : "none";
            }
        }
        currentPageNum = targetPageNum;
        return;
    }

    isTransitioning = true;
    currentPage.classList.remove("is-entering");
    currentPage.classList.add("is-leaving");

    setTimeout(() => {
        currentPage.style.display = "none";
        currentPage.classList.remove("is-leaving");

        targetPage.style.display = "flex";
        targetPage.classList.add("is-entering");

        void targetPage.offsetWidth;
        targetPage.classList.remove("is-entering");

        currentPageNum = targetPageNum;
        isTransitioning = false;
    }, transitionMs);
}

if (prevBtn) {
    prevBtn.addEventListener("click", () => {
        if (isTransitioning) return;
        if (currentPageNum <= 1) {
            goToMainMenu();
        } else {
            showPage(currentPageNum - 1, true);
        }
    });
}

if (nextBtn) {
    nextBtn.addEventListener("click", () => {
        if (isTransitioning) return;
        if (currentPageNum >= totalPages) {
            goToMainMenu();
        } else {
            showPage(currentPageNum + 1, true);
        }
    });
}

showPage(currentPageNum, false);