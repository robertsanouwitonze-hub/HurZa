
/* =========================================
   HURZA — EMPLOYEE INTERVIEW
   Version 1.0
   Frontend prototype — no database yet
========================================= */


/* =========================================
   1. QUESTIONS
========================================= */

const questions = [

    {
        id: "full_name",
        category: "AMAKURU YAWE",
        title: "Witwa nde?",
        description: "Tubwire amazina yawe.",
        type: "text",
        placeholder: "Andika amazina yawe...",
        required: true
    },

    {
        id: "age_group",
        category: "IMYAKA YAWE",
        title: "Ufite imyaka ingahe?",
        description: "Hitamo icyiciro cy'imyaka urimo.",
        type: "select",
        options: [
            "Munsi y'imyaka 16",
            "Imyaka 16–17",
            "Imyaka 18–24",
            "Imyaka 25–34",
            "Imyaka 35–44",
            "Imyaka 45–54",
            "Imyaka 55 cyangwa hejuru"
        ],
        required: true
    },

    {
        id: "location",
        category: "AHO UHEREREYE",
        title: "Utuye he?",
        description: "Tubwire akarere utuyemo.",
        type: "text",
        placeholder: "Urugero: Musanze...",
        required: true
    },

    {
        id: "skills",
        category: "UBUSHOBOZI BWAWE",
        title: "Ni ibihe bintu ushoboye gukora?",
        description: "Hitamo ibyo ushoboye. Ushobora guhitamo byinshi.",
        type: "multiselect",
        options: [
            "Ubuhinzi",
            "Gutwara imodoka",
            "Gusana ibikoresho",
            "Ubwubatsi",
            "Guteka",
            "Isuku",
            "Kudoda",
            "Ikoranabuhanga",
            "Ubucuruzi",
            "Gufasha mu rugo",
            "Gukora ubusitani",
            "Ibindi"
        ],
        required: true
    },

    {
        id: "experience",
        category: "UBURAMBE",
        title: "Umaze igihe kingana iki ukora ibi?",
        description: "N'iyo waba utarabikoraho kenshi, nta kibazo.",
        type: "select",
        options: [
            "Nta burambe ndagira, ariko ndashaka kwiga",
            "Munsi y'umwaka umwe",
            "Umwaka 1–2",
            "Imyaka 3–5",
            "Imyaka irenga 5"
        ],
        required: true
    },

    {
        id: "availability",
        category: "IGIHE",
        title: "Ni ryari ushobora gukora?",
        description: "Hitamo igihe kikubereye.",
        type: "select",
        options: [
            "Buri munsi",
            "Mu minsi y'akazi",
            "Mu mpera z'icyumweru",
            "Mu gitondo",
            "Nimugoroba",
            "Igihe cyose mboneye akazi"
        ],
        required: true
    },

    {
        id: "work_preference",
        category: "UBWOKO BW'AKAZI",
        title: "Wifuza gukora akazi kameze gute?",
        description: "Hitamo uburyo ukunda.",
        type: "select",
        options: [
            "Akazi gahoraho",
            "Akazi k'igihe gito",
            "Akazi ko ku munsi",
            "Akazi ko mu gihe cy'ibiruhuko",
            "Akazi ako ari ko kose kankwiriye"
        ],
        required: true
    },

    {
        id: "pay_preference",
        category: "IGIHEMBERWA",
        title: "Wifuza guhembwa gute?",
        description: "Hitamo uburyo wumva bwakubera bwiza. Ushobora no kubireka.",
        type: "select",
        options: [
            "Ku munsi",
            "Buri cyumweru",
            "Buri kwezi",
            "Biterwa n'akazi",
            "Nta cyo mpitamo ubu"
        ],
        required: false
    }

];


/* =========================================
   2. STATE
========================================= */

let currentQuestion = 0;

let answers = {};

let currentAnswer = "";

let isConfirmed = false;

let recognition = null;

let isListening = false;


/* =========================================
   3. ELEMENTS
========================================= */

const intro = document.getElementById("intro");
const interview = document.getElementById("interview");
const completion = document.getElementById("completion");

const startButton = document.getElementById("startSurvey");

const questionCategory = document.getElementById("questionCategory");
const questionTitle = document.getElementById("questionTitle");
const questionDescription = document.getElementById("questionDescription");

const answerInput = document.getElementById("answerInput");
const answerArea = document.getElementById("answerArea");
const answerOptions = document.getElementById("answerOptions");

const confirmationArea = document.getElementById("confirmationArea");
const confirmedAnswer = document.getElementById("confirmedAnswer");

const editAnswerButton = document.getElementById("editAnswer");
const nextButton = document.getElementById("nextButton");
const backButton = document.getElementById("backButton");

const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const microphoneButton = document.getElementById("microphoneButton");
const voiceFeedback = document.getElementById("voiceFeedback");

const robotStatus = document.getElementById("robotStatus");
const robot = document.getElementById("robot");

const completionSummary = document.getElementById("completionSummary");
const downloadButton = document.getElementById("downloadAnswers");


/* =========================================
   4. HELPER FUNCTIONS
========================================= */

function showElement(element) {
    element.classList.remove("hidden");
}

function hideElement(element) {
    element.classList.add("hidden");
}


function setRobotStatus(message) {
    robotStatus.textContent = message;
}


function formatAnswer(value) {

    if (Array.isArray(value)) {
        return value.join(", ");
    }

    return String(value ?? "");
}


function getAgeGroup() {
    return answers.age_group || null;
}


/* =========================================
   5. START INTERVIEW
========================================= */

startButton.addEventListener("click", () => {

    hideElement(intro);
    showElement(interview);

    currentQuestion = 0;

    renderQuestion();

});


/* =========================================
   6. DISPLAY QUESTION
========================================= */

function renderQuestion() {

    stopListening();

    const question = questions[currentQuestion];

    if (!question) return;

    isConfirmed = false;

    currentAnswer = answers[question.id] ?? (
        question.type === "multiselect" ? [] : ""
    );

    questionCategory.textContent = question.category;
    questionTitle.textContent = question.title;
    questionDescription.textContent = question.description;

    progressText.textContent =
        `Ikibazo ${currentQuestion + 1} kuri ${questions.length}`;

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressFill.style.width = `${progress}%`;

    hideElement(confirmationArea);

    showElement(answerArea);

    answerInput.value = "";

    answerOptions.innerHTML = "";

    hideElement(answerOptions);

    voiceFeedback.textContent =
        "Ushobora kwandika igisubizo cyawe.";

    nextButton.textContent = "Emeza kandi ukomeze →";

    backButton.style.visibility =
        currentQuestion === 0 ? "hidden" : "visible";


    if (question.type === "text") {

        answerInput.placeholder = question.placeholder;

        answerInput.type = "text";

        answerInput.value = currentAnswer;

        showElement(answerInput);

        showElement(microphoneButton);

        showElement(answerArea);

        answerInput.focus();

    }


    if (question.type === "select") {

        hideElement(answerInput);

        hideElement(microphoneButton);

        showElement(answerOptions);

        renderOptions(question.options, false);

    }


    if (question.type === "multiselect") {

        hideElement(answerInput);

        hideElement(microphoneButton);

        showElement(answerOptions);

        renderOptions(question.options, true);

    }


    if (currentAnswer.length > 0) {

        nextButton.disabled = false;

    } else if (Array.isArray(currentAnswer) && currentAnswer.length > 0) {

        nextButton.disabled = false;

    } else {

        nextButton.disabled = false;

    }

    setRobotStatus("Ndakumva. Reka dusubize iki kibazo.");
}


/* =========================================
   7. RENDER SELECTABLE OPTIONS
========================================= */

function renderOptions(options, multiple) {

    answerOptions.innerHTML = "";

    showElement(answerOptions);

    options.forEach(option => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "answer-option";

        button.textContent = option;

        button.setAttribute("aria-pressed", "false");

        const selected = multiple
            ? currentAnswer.includes(option)
            : currentAnswer === option;

        if (selected) {
            button.classList.add("selected");
            button.setAttribute("aria-pressed", "true");
        }

        button.addEventListener("click", () => {

            if (isConfirmed) return;

            if (multiple) {

                if (currentAnswer.includes(option)) {

                    currentAnswer =
                        currentAnswer.filter(item => item !== option);

                } else {

                    currentAnswer = [...currentAnswer, option];

                }

            } else {

                currentAnswer = option;

            }

            renderOptions(options, multiple);

            nextButton.disabled = false;

        });

        answerOptions.appendChild(button);

    });

}


/* =========================================
   8. TEXT INPUT
========================================= */

answerInput.addEventListener("input", () => {

    currentAnswer = answerInput.value.trim();

});


/* =========================================
   9. VOICE RECOGNITION
========================================= */

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;


function initializeSpeechRecognition() {

    if (!SpeechRecognition) {

        voiceFeedback.textContent =
            "Ijwi ntirishyigikiwe n'iyi browser. Andika igisubizo cyawe.";

        microphoneButton.disabled = true;

        microphoneButton.title =
            "Ijwi ntirishyigikiwe n'iyi browser.";

        return;

    }

    recognition = new SpeechRecognition();

    recognition.lang = "rw-RW";

    recognition.continuous = false;

    recognition.interimResults = false;

    recognition.maxAlternatives = 1;


    recognition.onstart = () => {

        isListening = true;

        microphoneButton.classList.add("listening");

        voiceFeedback.textContent =
            "Ndakumva... Vuga igisubizo cyawe.";

        setRobotStatus("Ndakumva. Komeza uvuge.");

    };


    recognition.onresult = (event) => {

        const transcript =
            event.results[0][0].transcript;

        answerInput.value = transcript;

        currentAnswer = transcript.trim();

        voiceFeedback.textContent =
            `Ibyo numvise: "${transcript}". Bikosore niba bikenewe.`;

        setRobotStatus("Numvise igisubizo cyawe. Kigenzure.");

    };


    recognition.onerror = (event) => {

        isListening = false;

        microphoneButton.classList.remove("listening");

        if (event.error === "not-allowed") {

            voiceFeedback.textContent =
                "Nta ruhushya rwo gukoresha microphone watanze.";

        } else if (event.error === "no-speech") {

            voiceFeedback.textContent =
                "Nta jambo numvise. Ongera ugerageze cyangwa wandike.";

        } else {

            voiceFeedback.textContent =
                "Ijwi ntiryumvikanye neza. Ongera ugerageze cyangwa wandike.";

        }

        setRobotStatus("Ndacyahari. Ushobora no kwandika.");

    };


    recognition.onend = () => {

        isListening = false;

        microphoneButton.classList.remove("listening");

    };

}


function stopListening() {

    if (recognition && isListening) {

        recognition.stop();

        isListening = false;

        microphoneButton.classList.remove("listening");

    }

}


microphoneButton.addEventListener("click", () => {

    if (!recognition) {

        voiceFeedback.textContent =
            "Ijwi ntirishyigikiwe hano. Ushobora kwandika igisubizo.";

        return;

    }

    if (isListening) {

        stopListening();

        voiceFeedback.textContent = "Guhagarika kumva ijwi.";

        return;

    }

    try {

        recognition.start();

    } catch (error) {

        voiceFeedback.textContent =
            "Ntibishobotse gutangira kumva ijwi. Ongera ugerageze.";

    }

});


initializeSpeechRecognition();


/* =========================================
   10. CONFIRM ANSWER
========================================= */

function confirmAnswer() {

    const question = questions[currentQuestion];

    let answer = currentAnswer;

    if (question.type === "text") {

        answer = answerInput.value.trim();

    }

    if (question.type === "multiselect") {

        if (!Array.isArray(answer) || answer.length === 0) {

            voiceFeedback.textContent =
                "Hitamo nibura kimwe mu bisubizo.";

            return;

        }

    } else if (!answer && question.required) {

        voiceFeedback.textContent =
            "Banza usubize iki kibazo kugira ngo dukomeze.";

        answerInput.focus();

        return;

    }


    currentAnswer = answer;

    confirmedAnswer.textContent = formatAnswer(answer);

    hideElement(answerArea);

    hideElement(answerOptions);

    showElement(confirmationArea);

    isConfirmed = true;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Rangiza ikiganiro ✓"
            : "Yego, komeza →";

    setRobotStatus("Reba niba igisubizo cyawe ari cyo.");

}


/* =========================================
   11. EDIT ANSWER
========================================= */

editAnswerButton.addEventListener("click", () => {

    isConfirmed = false;

    hideElement(confirmationArea);

    const question = questions[currentQuestion];

    if (question.type === "text") {

        showElement(answerArea);

        answerInput.value = currentAnswer;

        answerInput.focus();

    } else {

        showElement(answerOptions);

        renderOptions(
            question.options,
            question.type === "multiselect"
        );

    }

    nextButton.textContent = "Emeza kandi ukomeze →";

    setRobotStatus("Nta kibazo. Ushobora gukosora igisubizo.");

});


/* =========================================
   12. NEXT QUESTION
========================================= */

nextButton.addEventListener("click", () => {

    if (!isConfirmed) {

        confirmAnswer();

        return;

    }

    const question = questions[currentQuestion];

    answers[question.id] = currentAnswer;

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        renderQuestion();

    } else {

        finishInterview();

    }

});


/* =========================================
   13. PREVIOUS QUESTION
========================================= */

backButton.addEventListener("click", () => {

    stopListening();

    if (currentQuestion === 0) {

        hideElement(interview);

        showElement(intro);

        return;

    }

    if (isConfirmed) {

        answers[questions[currentQuestion].id] = currentAnswer;

    }

    currentQuestion--;

    renderQuestion();

});


/* =========================================
   14. FINISH INTERVIEW
========================================= */

function finishInterview() {

    stopListening();

    hideElement(interview);

    showElement(completion);

    const age = getAgeGroup();

    const isMinor =
        age === "Munsi y'imyaka 16" ||
        age === "Imyaka 16–17";

    completionSummary.innerHTML = "";

    const summaryItems = [

        ["Amazina", answers.full_name],

        ["Icyiciro cy'imyaka", answers.age_group],

        ["Aho atuye", answers.location],

        ["Ubushobozi", answers.skills],

        ["Uburambe", answers.experience],

        ["Igihe ashobora gukora", answers.availability],

        ["Ubwoko bw'akazi", answers.work_preference],

        ["Uburyo bwo guhembwa", answers.pay_preference || "Nta gisubizo"]

    ];

    summaryItems.forEach(([label, value]) => {

        const item = document.createElement("div");

        item.className = "summary-item";

        const heading = document.createElement("strong");

        heading.textContent = label;

        const paragraph = document.createElement("p");

        paragraph.textContent = formatAnswer(value) || "Nta gisubizo";

        item.appendChild(heading);

        item.appendChild(paragraph);

        completionSummary.appendChild(item);

    });


    const notice = document.getElementById("saveNotice");

    if (isMinor) {

        notice.textContent =
            "Ibisubizo ntibirabikwa kuri seriveri. Mu gihe kizaza, HurZa izagenzura amategeko n'umutekano bijyanye n'imyaka yawe mbere yo kukwereka amahirwe y'akazi.";

    } else {

        notice.textContent =
            "Ibisubizo byawe biri muri iyi porogaramu gusa. Ntibirabikwa kuri seriveri.";

    }

}


/* =========================================
   15. DOWNLOAD ANSWERS
========================================= */

downloadButton.addEventListener("click", () => {

    const exportData = {

        platform: "HurZa",

        form: "Employee registration",

        created_at: new Date().toISOString(),

        answers: answers

    };

    const file = new Blob(

        [JSON.stringify(exportData, null, 4)],

        { type: "application/json" }

    );

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;

    link.download = "hurza-employee-answers.json";

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

});


/* =========================================
   16. INITIALIZATION
========================================= */

console.log("HurZa employee interview initialized.");

