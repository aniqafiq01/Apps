const skipBtn = document.getElementById("skip-btn");
const levelVideo = document.getElementById("level-video");
const page1 = document.getElementById("qawaidlvl6-page1");
const page2 = document.getElementById("qawaidlvl6-page2");
const bgMusic = document.getElementById("bg-music");

if (levelVideo) {
    levelVideo.addEventListener("ended", goToNextPage1);
}

if (skipBtn) {
    skipBtn.addEventListener("click", goToNextPage1);
}

function goToNextPage1() {
    if (levelVideo) levelVideo.pause();
    if (page1) page1.style.display = "none";
    if (page2) page2.style.display = "block";

    if (bgMusic) {
        bgMusic.volume = 0.6; // Sets volume to 30% so it's not too loud
        bgMusic.play().catch(error => {
            console.log("Browser blocked autoplay. User needs to interact first.");
    });
    }

    const musicBtn = document.getElementById("music-toggle-btn")
    if (musicBtn) musicBtn.style.display = "block"
}

function toggleMusic() {
    const musicBtn = document.getElementById("music-toggle-btn");
    
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.innerText = "🔊";
    } else {
        bgMusic.pause();
        musicBtn.innerText = "🔇";
    }
}

// MCQ Question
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

let currentPageNum = 2; 
let isRetryMode = false;
let retryQueue = []; 

function goToNextPage() {
    if (isRetryMode) {
        goToReviewPage();
        return;
    }

    const currentPage = document.getElementById("qawaidlvl6-page" + currentPageNum);
    const nextPageNum = currentPageNum + 1;
    const nextPage = document.getElementById("qawaidlvl6-page" + nextPageNum);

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
        const secondButton = parentPage.querySelector(".second-button");
        const finalButton = parentPage.querySelector(".final-button");
        const mcqQuestion = parentPage.querySelector(".mcq-options");


        if (!determineInputEl) {
            alert("ERROR: The JavaScript cannot find the text boxes. Check your HTML classes!");
            return;
        }

        const posDetermine = (determineInputEl.value !== undefined ? determineInputEl.value : determineInputEl.innerText || "").trim();

        if (posDetermine === "") {
            alert("الرجاء الإجابة على الفراغات!");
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
            if (answerYes) answerYes.style.display = "block"
            if (secondButton) secondButton.style.display = "none";
            if (irabContainer) irabContainer.style.display = "block";
            if (mcqQuestion) mcqQuestion.style.display = "block";
            if (finalButton) finalButton.style.display = "block";;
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

// Twin Checking

function checkTwin(evalBtnElement) {
    try {
        const parentPage = evalBtnElement.closest(".quiz-page");
        if (!parentPage) return;
        
        const answerYes = parentPage.querySelector(".answer-evaluation-yes");
        const answerNo = parentPage.querySelector(".answer-evaluation-no");
        const nextButton = parentPage.querySelector(".next-page-btn");

        const firstInputEl = parentPage.querySelector(".twin-first");
        const secondInputEl = parentPage.querySelector(".twin-second");

        if (!firstInputEl || !secondInputEl) {
            alert("ERROR: The JavaScript cannot find the text boxes. Check your HTML classes!");
            return;
        }

        const firstVal = (firstInputEl.value !== undefined ? firstInputEl.value : firstInputEl.innerText || "").trim();
        const secondVal = (secondInputEl.value !== undefined ? secondInputEl.value : secondInputEl.innerText || "").trim();

        if (firstVal === "" || secondVal === "") {
            alert("الرجاء الإجابة على جميع الفراغات! (Please fill in all blanks)");
            return -1;
        }

        const rawFirst = evalBtnElement.getAttribute("data-first");
        const rawSecond = evalBtnElement.getAttribute("data-second");

        if (!rawFirst || !rawSecond) {
            alert("CRITICAL HTML ERROR: Your button is missing data-pos, data-state, or data-sign!");
            return;
        }

        firstInputEl.disabled = true;
        secondInputEl.disabled = true;
        evalBtnElement.disabled = true;
        
        if (nextButton) nextButton.style.display = "block";
        if (answerYes) answerYes.style.display = "none";
        if (answerNo) answerNo.style.display = "none";

        const validFirst = rawFirst.split(",").map(word => (word || "").trim());
        const validSecond = rawSecond.split(",").map(word => (word || "").trim());

        const isFirstCorrect = validFirst.includes(firstVal);
        const isSecondCorrect = validSecond.includes(secondVal);

        if (isFirstCorrect && isSecondCorrect) {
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

function checkCorrecting(evalBtnElement) {
    try {
        const parentPage = evalBtnElement.closest(".quiz-page");
        if (!parentPage) return;
        
        const answerYes = parentPage.querySelector(".answer-evaluation-yes");
        const answerNo = parentPage.querySelector(".answer-evaluation-no");
        const nextButton = parentPage.querySelector(".next-page-btn");
        const correctingContainer = parentPage.querySelector(".correcting-container");
        const correctingInputEl = parentPage.querySelector(".correcting-pos");

        if (!correctingInputEl) {
            alert("ERROR: The JavaScript cannot find the text boxes. Check your HTML classes!");
            return;
        }

        const posCorrecting = (correctingInputEl.value !== undefined ? correctingInputEl.value : correctingInputEl.innerText || "").trim();

        if (posCorrecting === "") {
            alert("الرجاء الإجابة على الفراغات! (Please fill in all blanks)");
            return -1;
        }

        const rawCorrecting = evalBtnElement.getAttribute("data-correcting");

        if (!rawCorrecting) {
            alert("CRITICAL HTML ERROR: Your button is missing data-pos, data-state, or data-sign!");
            return;
        }

        correctingInputEl.disabled = true;
        evalBtnElement.disabled = true;
        
        if (answerNo) answerNo.style.display = "none";

        const validCorrecting = rawCorrecting.split(",").map(word => (word || "").trim());

        const isCorrectingCorrect = validCorrecting.includes(posCorrecting);

        if (isCorrectingCorrect) {
            if (answerYes) answerYes.style.display = "block";
            if (nextButton) nextButton.style.display = "block";

        } else {
            if (answerNo) answerNo.style.display = "block"; 
            if (nextButton) nextButton.style.display = "block";
            
            return 0; 
        }

    } catch (err) {
        alert("Bug caught in checkDetermine: " + err.message);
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