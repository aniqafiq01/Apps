

const introVideoWrapper = document.getElementById("intro-video");
const actualVideo = introVideoWrapper ? introVideoWrapper.querySelector("video") : null;
const introVideo = document.getElementById("intro-video");
const skipBtn = document.getElementById("skip-btn");
const videopage = document.getElementById("video-page");
const mainpage = document.getElementById("main-page");

if (actualVideo) {
    actualVideo.addEventListener("ended", goToNextPage);
}

if (skipBtn) {
    skipBtn.addEventListener("click", goToNextPage);
}

function goToNextPage() {
    if (actualVideo) {
        actualVideo.pause();
    }

    if (videopage) {
        videopage.style.display = "none";
    }

    if (mainpage) { 
        mainpage.style.display = "block";
    }
}

// page video tamat, pergi ke main page

const startButton = document.getElementById("main-btn");
const mainPage = document.getElementById("main-page");
const darsBtn = document.getElementById("dars-btn");
const commonBtn = document.getElementById("common-btn");
const wazanBtn = document.getElementById("wazan-btn");
const gameBtn = document.getElementById("game-btn");

darsBtn.addEventListener("click", function() {
    window.location.href = "./dars/surahmenu.html"; 
});

wazanBtn.addEventListener("click", function() {
    window.location.href = "./wazan/wazanmenu.html"; 
});

gameBtn.addEventListener("click", function() {
    window.location.href = "./game/gamemenu.html"; 
});