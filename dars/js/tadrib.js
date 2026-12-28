let currentPageNum = 1;
const totalPages = document.querySelectorAll(".quiz-page").length;
const mainMenuUrl = getMainMenuUrl();
const transitionMs = 240;
let isTransitioning = false;

const prevBtn = document.getElementById("prev-page-btn");
const nextBtn = document.getElementById("next-page-btn");

function getMainMenuUrl() {
    const fileName = window.location.pathname.split("/").pop() || "";
    const match = fileName.match(/^(.+?)tadrib\.html$/i);

    if (match) {
        return `./${match[1]}choice.html`;
    }

    return "./index.html";
}

function goToMainMenu() {
    window.location.href = getMainMenuUrl();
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

let quizSelectedOption = null;

function selectMcq(clickedButton) {
    const parentPage = clickedButton.closest(".quiz-page") || clickedButton.parentElement;
    parentPage.querySelectorAll(".option-btn").forEach(btn => {
        btn.classList.remove("selected");
    });
    quizSelectedOption = clickedButton;
    quizSelectedOption.classList.add("selected");
}

function checkAnswer(evalBtnElement) {
    const parentPage = evalBtnElement.closest(".quiz-page");
    const answerYes = parentPage.querySelector(".answer-evaluation-yes");
    const answerNo = parentPage.querySelector(".answer-evaluation-no");
    const nextButton = parentPage.querySelector(".next-page-btn");

    if (quizSelectedOption === null) {
        alert("اختر الإجابة");
        return -1;
    }

    parentPage.querySelectorAll(".option-btn").forEach(btn => {
        btn.disabled = true;
    });
    evalBtnElement.disabled = true;

    if (answerYes) answerYes.style.display = "none";
    if (answerNo) answerNo.style.display = "none";
    
    if (quizSelectedOption.classList.contains("correct-option")) {
        if (answerYes) answerYes.style.display = "block"; 
        if (nextButton) nextButton.style.display = "block";
        return 1;
    } else {
        if (answerNo) answerNo.style.display = "block";
        if (nextButton) nextButton.style.display = "block";
        return 0;
    }
}

let isRetryMode = false;
let retryQueue = []; 

function goToNextPage() {
    if (isRetryMode) {
        goToReviewPage();
        return;
    }

    const currentPage = document.getElementById("qawaidlvl1-page" + currentPageNum);
    const nextPageNum = currentPageNum + 1;
    const nextPage = document.getElementById("qawaidlvl1-page" + nextPageNum);

    if (currentPage) currentPage.style.display = "none";

    if (nextPage) {
        nextPage.style.display = "block";
        currentPageNum = nextPageNum;
        quizSelectedOption = null; 
    } else {
        calculateFinalScore();
    }
}

function calculateFinalScore() {
    let correctCount = 0;
    let totalQuestions = 0;
    retryQueue = []; 

    const allPages = document.querySelectorAll(".quiz-page");
    
    allPages.forEach(page => {
        const evalBtn = page.querySelector(".eval-btn");
        if (evalBtn && page.id !== "result-page") { 
            totalQuestions++;
            const yesPopup = page.querySelector(".answer-evaluation-yes");
            const noPopup = page.querySelector(".answer-evaluation-no");

            if (yesPopup && yesPopup.style.display === "block") {
                correctCount++;
            } else if (noPopup && noPopup.style.display === "block") {
                retryQueue.push(page.id); 
            }
        }
    });

    const resultPage = document.getElementById("result-page");
    if (resultPage) resultPage.style.display = "block";

    document.getElementById("score-display").innerText = correctCount + " / " + totalQuestions;

    const retryBtn = document.getElementById("retry-btn");
    const finishBtn = document.getElementById("finish-course-btn");

    if (retryQueue.length > 0) {
        if (retryBtn) retryBtn.style.display = "inline-block";
        if (finishBtn) finishBtn.style.display = "none";
    } else {
        if (retryBtn) retryBtn.style.display = "none";
        if (finishBtn) finishBtn.style.display = "inline-block";
    }
}

function startRetry() {
    if (retryQueue.length === 0) return;
    isRetryMode = true;
    goToReviewPage();
}

function goToReviewPage() {
    document.querySelectorAll(".quiz-page").forEach(p => p.style.display = "none");
    document.getElementById("result-page").style.display = "none";

    const notePage = document.getElementById("note-page");
    if (notePage) notePage.style.display = "none";

    if (retryQueue.length > 0) {
        const nextPageId = retryQueue.shift(); 
        const targetPage = document.getElementById(nextPageId);
        if (targetPage) {
            targetPage.style.display = "block";
            unlockPage(targetPage); 
        }
    } else {
        isRetryMode = false;
        calculateFinalScore();
    }
}

function unlockPage(page) {
    const nextBtn = page.querySelector(".next-page-btn");
    const noPopup = page.querySelector(".answer-evaluation-no");
    const evalBtn = page.querySelector(".eval-btn");

    if (nextBtn) nextBtn.style.display = "none";
    if (noPopup) noPopup.style.display = "none";
    if (evalBtn) evalBtn.disabled = false;

    page.querySelectorAll(".option-btn").forEach(btn => {
        btn.disabled = false;
        btn.classList.remove("selected");
    });

    const optionsZone = page.querySelector(".options-zone");
    page.querySelectorAll(".drag-item").forEach(btn => {
        btn.disabled = false;
        btn.setAttribute("draggable", "true");
        if (optionsZone) optionsZone.appendChild(btn); 
    });
    if (typeof updatePlaceholder === "function") updatePlaceholder(page);

    page.querySelectorAll(".irab-pos, .irab-state, .irab-sign").forEach(input => {
        input.disabled = false;
        input.value = ""; 
    });
}

// Drag and Drop Questions
window.activeDragId = null;

function handleDragStart(event) {
    window.activeDragId = event.target.id;
    event.dataTransfer.setData("text/plain", event.target.id);
}

function allowDrop(event) {
    event.preventDefault(); 
}

function handleDrop(event, dropZoneElement) {
    event.preventDefault();
    const draggedId = event.dataTransfer.getData("text/plain") || window.activeDragId;
    const draggedBtn = document.getElementById(draggedId);

    if (draggedBtn) {
        const trueZone = dropZoneElement.closest(".sentence-zone") || dropZoneElement.closest(".options-zone");
        if (trueZone) {
            trueZone.appendChild(draggedBtn);
            updatePlaceholder(trueZone.closest(".quiz-page"));
        }
    }
}

function handleTap(clickedBtn) {
    const parentContainer = clickedBtn.closest(".quiz-container") || clickedBtn.closest(".quiz-page");
    const sentenceZone = parentContainer.querySelector(".sentence-zone");
    const optionsZone = parentContainer.querySelector(".options-zone");

    if (clickedBtn.parentElement.classList.contains("options-zone")) {
        if (sentenceZone) sentenceZone.appendChild(clickedBtn);
    } else {
        if (optionsZone) optionsZone.appendChild(clickedBtn);
    }
    updatePlaceholder(parentContainer);
}

function updatePlaceholder(parentPage) {
    if (!parentPage) return;
    const sentenceZone = parentPage.querySelector(".sentence-zone");
    const placeholder = parentPage.querySelector(".placeholder-text");
    
    if (sentenceZone && placeholder) {
        placeholder.style.display = sentenceZone.querySelectorAll('.drag-item').length > 0 ? "none" : "block";
    }
}

function checkSentence(evalBtnElement) {
    const parentPage = evalBtnElement.closest(".quiz-page");
    const sentenceZone = parentPage.querySelector(".sentence-zone");
    
    const answerYes = parentPage.querySelector(".answer-evaluation-yes");
    const answerNo = parentPage.querySelector(".answer-evaluation-no");
    const nextButton = parentPage.querySelector(".next-page-btn");

    const userWords = sentenceZone.querySelectorAll(".drag-item");
    
    if (userWords.length === 0) {
        alert("قم بترتيب الجملة أولا");
        return -1;
    }

    parentPage.querySelectorAll(".drag-item").forEach(btn => {
        btn.disabled = true;
        btn.setAttribute("draggable", "false");
    });
    evalBtnElement.disabled = true;

    if (nextButton) nextButton.style.display = "block";
    if (answerYes) answerYes.style.display = "none";
    if (answerNo) answerNo.style.display = "none";

    let userAnswer = [];
    userWords.forEach(word => userAnswer.push(word.id));

    const userSequenceString = userAnswer.join(",");
    let correctSequenceString = evalBtnElement.getAttribute("data-answer");

    if (!correctSequenceString) {
        alert("Error: Button is missing 'data-answer' attribute in HTML!");
        return;
    }

    correctSequenceString = correctSequenceString.replace(/\s+/g, '');

    if (userSequenceString === correctSequenceString) {
        if (answerYes) answerYes.style.display = "block";
        return 1;
    } else {
        if (answerNo) answerNo.style.display = "block";
        return 0;
    }
}

// Determine Questions

function checkDetermine(evalBtnElement) {
    try {
        const parentPage = evalBtnElement.closest(".quiz-page");
        if (!parentPage) return;
        
        const answerYes = parentPage.querySelector(".answer-evaluation-yes");
        const answerNo = parentPage.querySelector(".answer-evaluation-no");
        const nextButton = parentPage.querySelector(".next-page-btn");
        const determineContainer = parentPage.querySelector(".determine-container");
        const determineInputEl = parentPage.querySelector(".determine-pos");
        const irabContainer = parentPage.querySelector(".irab-container");

        if (!determineInputEl) {
            alert("ERROR: The JavaScript cannot find the text boxes. Check your HTML classes!");
            return;
        }

        const posDetermine = (determineInputEl.value !== undefined ? determineInputEl.value : determineInputEl.innerText || "").trim();

        if (posDetermine === "") {
            alert("الرجاء الإجابة على الفراغات! (Please fill in all blanks)");
            return -1;
        }

        const rawDetermine = evalBtnElement.getAttribute("data-determine");

        if (!rawDetermine) {
            alert("CRITICAL HTML ERROR: Your button is missing data-pos, data-state, or data-sign!");
            return;
        }

        determineInputEl.disabled = true;
        evalBtnElement.disabled = true;
        
        if (answerNo) answerNo.style.display = "none";

        const validDetermine = rawDetermine.split(",").map(word => (word || "").trim());

        const isDetermineCorrect = validDetermine.includes(posDetermine);

        if (isDetermineCorrect) {
            if (answerYes) answerYes.style.display = "block";
            if (nextButton) nextButton.style.display = "block";
            return 1;
        } else {
            if (answerNo) answerNo.style.display = "block"; 
            if (nextButton) nextButton.style.display = "block";
            return 0; 
        }
    } catch (err) {
        alert("Bug caught in checkDetermine: " + err.message);
    }
}

// Irab Questions
function checkIrab(evalBtnElement) {
    try {
        const parentPage = evalBtnElement.closest(".quiz-page");
        if (!parentPage) return;
        
        const answerYes = parentPage.querySelector(".answer-evaluation-yes");
        const answerNo = parentPage.querySelector(".answer-evaluation-no");
        const nextButton = parentPage.querySelector(".next-page-btn");

        const posInputEl = parentPage.querySelector(".irab-pos");
        const stateInputEl = parentPage.querySelector(".irab-state");
        const signInputEl = parentPage.querySelector(".irab-sign");

        if (!posInputEl || !stateInputEl || !signInputEl) {
            alert("ERROR: The JavaScript cannot find the text boxes. Check your HTML classes!");
            return;
        }

        const posVal = (posInputEl.value !== undefined ? posInputEl.value : posInputEl.innerText || "").trim();
        const stateVal = (stateInputEl.value !== undefined ? stateInputEl.value : stateInputEl.innerText || "").trim();
        const signVal = (signInputEl.value !== undefined ? signInputEl.value : signInputEl.innerText || "").trim();

        if (posVal === "" || stateVal === "" || signVal === "") {
            alert("الرجاء الإجابة على جميع الفراغات! (Please fill in all blanks)");
            return -1;
        }

        const rawPos = evalBtnElement.getAttribute("data-pos");
        const rawState = evalBtnElement.getAttribute("data-state");
        const rawSign = evalBtnElement.getAttribute("data-sign");

        if (!rawPos || !rawState || !rawSign) {
            alert("CRITICAL HTML ERROR: Your button is missing data-pos, data-state, or data-sign!");
            return;
        }

        posInputEl.disabled = true;
        stateInputEl.disabled = true;
        signInputEl.disabled = true;
        evalBtnElement.disabled = true;
        
        if (nextButton) nextButton.style.display = "block";
        if (answerYes) answerYes.style.display = "none";
        if (answerNo) answerNo.style.display = "none";

        const validPos = rawPos.split(",").map(word => (word || "").trim());
        const validState = rawState.split(",").map(word => (word || "").trim());
        const validSign = rawSign.split(",").map(word => (word || "").trim());

        const isPosCorrect = validPos.includes(posVal);
        const isStateCorrect = validState.includes(stateVal);
        const isSignCorrect = validSign.includes(signVal);

        if (isPosCorrect && isStateCorrect && isSignCorrect) {
            if (answerYes) answerYes.style.display = "block"; 
            return 1; 
        } else {
            if (answerNo) answerNo.style.display = "block"; 
            return 0; 
        }
    } catch (err) {
        alert("Bug caught in checkIrab: " + err.message);
    }
}

function gotoNotes(noteButton) {
    const notePage = document.getElementById("note-page");
    const resultPage = document.getElementById("result-page");
    if (notePage) notePage.style.display = "block";
    if (resultPage) resultPage.style.display = "none";
}

function closeNotes() {
    const notePage = document.getElementById("note-page");
    const resultPage = document.getElementById("result-page");
    if (notePage) notePage.style.display = "none";
    if (resultPage) resultPage.style.display = "block";
}

function toggleAccordion(headerElement) {
    const parentBox = headerElement.closest('.content-box');
    const bodyBox = parentBox.querySelector('.box-body');
    
    if (bodyBox.style.display === "block") {
        bodyBox.style.display = "none";
        parentBox.classList.remove("open");
    } else {
        bodyBox.style.display = "block";
        parentBox.classList.add("open");
    }
}

const finishBtn = document.getElementById("finish-course-btn");

finishBtn.addEventListener("click", function() {
        window.location.href = "../mainpages/levelqawaid.html"; 
    });

page.querySelectorAll(".determine-pos, .irab-pos, .irab-state, .irab-sign").forEach(input => {
    input.disabled = false;
    input.value = "";
});