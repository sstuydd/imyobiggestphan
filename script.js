const profilePictureInput =
    document.getElementById("profile-picture");

const profilePreview =
    document.getElementById("profile-preview");

const usernameInput =
    document.getElementById("username");

const createProfileButton =
    document.getElementById("create-profile-button");

const profileScreen =
    document.getElementById("profile-screen");

const startScreen =
    document.getElementById("start-screen");

const createdProfilePicture =
    document.getElementById("created-profile-picture");

const welcomeText =
    document.getElementById("welcome-text");

const isaacModal =
    document.getElementById("isaac-modal");

const showIsaacPicture =
    document.getElementById("show-isaac-picture");

const isaacPicture =
    document.getElementById("isaac-picture");

const closeIsaacModal =
    document.getElementById("close-isaac-modal");

const darkEventMusic =
    document.getElementById("dark-event-music");


let selectedImageUrl = "";
let currentUsername = "";


/* Profil fotoğrafı seçildiğinde çalışır. */
profilePictureInput.addEventListener("change", function () {
    const selectedFile = profilePictureInput.files[0];

    if (selectedFile) {
        selectedImageUrl = URL.createObjectURL(selectedFile);

        profilePreview.src = selectedImageUrl;
        profilePreview.style.display = "block";
    }
});


/* Profil Oluştur butonuna basıldığında çalışır. */
createProfileButton.addEventListener("click", function () {
    const username = usernameInput.value.trim();

    const normalizedUsername = username
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

    const isaacNames = [
        "isaac",
        "thesaac",
        "theisaac"
];

    if (isaacNames.includes(normalizedUsername)) {
        isaacPicture.style.display = "none";
        isaacModal.classList.add("visible");
        return;
    }

    const forbiddenNames = [
        "god",
        "thegod",
        "iamgod"
    ];

    if (forbiddenNames.includes(normalizedUsername)) {
        alert("AYYYYYNEN");
        return;
    }
    if (normalizedUsername === "darkere") {
        alert("It's getting darker here...");
        return;
    }
    if (normalizedUsername === "kenan") {
        alert("sell.com Founder and CEO");
        return;
    }
    let displayUsername = username;

    if (normalizedUsername === "mefcs") {
            displayUsername = "🫩";
    }
    if (normalizedUsername === "yunus") {
        alert("Why didn't you type 'god'?");
        return;
    }

    if (username === "") {
        alert("Lütfen ismini yaz.");
        return;
    }

    if (selectedImageUrl === "") {
        alert("Lütfen bir profil fotoğrafı seç.");
        return;
    }

    currentUsername = displayUsername;

    createdProfilePicture.src = selectedImageUrl;
    welcomeText.textContent = `Hoş geldin, ${displayUsername}!`;

    profileScreen.style.display = "none";
    startScreen.style.display = "flex";
});
const startQuizButton =
    document.getElementById("start-quiz-button");

const quizScreen =
    document.getElementById("quiz-screen");

const progressText =
    document.getElementById("progress-text");

const difficultyBadge =
    document.getElementById("difficulty-badge");

const questionText =
    document.getElementById("question-text");

const answerButtons =
    document.getElementById("answer-buttons");

const resultScreen =
    document.getElementById("result-screen");

const resultProfilePicture =
    document.getElementById("result-profile-picture");

const resultUsername =
    document.getElementById("result-username");

const resultScore =
    document.getElementById("result-score");

const resultMessage =
    document.getElementById("result-message");

const restartQuizButton =
    document.getElementById("restart-quiz-button");

const liveScore =
    document.getElementById("live-score");

const settingsButtons =
    document.querySelectorAll(".settings-button");

const settingsModal =
    document.getElementById("settings-modal");

const closeSettingsButton =
    document.getElementById("close-settings-button");

const darkEventScreen =
    document.getElementById("dark-event-screen");

const questions = [
    {
        question: "Aşağıdaki şarkılardan en sevdiğin hangisi?",

        answers: [
            {
                text: "505",
                points: 100
            },
            {
                text: "BABYDOLL",
                points: 70
            },
            {
                text: "Creepin'",
                points: 40
            },
            {
                text: "We Still Don't Trust You",
                points: 5
            }
        ]
    },

    {
        question: "Aşağıdaki oyunlardan hangisi favorin?",

        answers: [
            {
                text: "Five Nights at Freddys's 2",
                points: 40
            },
            {
                text: "Brawl Stars",
                points: 100
            },
            {
                text: "The Binding of Isaac",
                points: 70
            },
            {
                text: "Genshin Impact",
                points: 0
            }
        ]
    },

    {
        question: "Aşağıdaki animelerden en sevdiğin hangisi?",

        answers: [
            {
                text: "Hajime No Ippo",
                points: 70
            },
            {
                text: "Dr.STONE",
                points: 40
            },
            {
                text: "Oshi no Ko",
                points: 0
            },
            {
                text: "JoJo",
                points: 100
            }
        ]
    },

    {
        question: "Aşağıdaki anime karakterlerinden hangisi favorin?",

        answers: [
            {
                text: "Senku Ishigami",
                points: 40
            },
            {
                text: "Johnny Joestar",
                points: 100
            },
            {
                text: "Azula",
                points: 0
            },
            {
                text: "Akaza",
                points: 70
            }
        ]
    },

    {
        question: "Aşağıdaki renklerden en sevdiğin hangisi?",

        answers: [
            {
                text: "Kırmızı",
                points: 40
            },
            {
                text: "Siyah",
                points: 70
            },
            {
                text: "Pembe",
                points: 0
            },
            {
                text: "Mavi",
                points: 100
            }
        ]
    },

    {
        question: "Aşağıdaki Mortis skinlerinden hangisi favorin?",

        answers: [
            {
                text: "Devilish Mortis",
                points: 100
            },
            {
                text: "Gala Mortis",
                points: 0
            },
            {
                text: "True Gold Mortis",
                points: 70
            },
            {
                text: "Dark Mecha Mortis",
                points: 40
            }
        ]
    },

    {
        question: "Aşağıdaki sanatçılardan hangisi favorin?",

        answers: [
            {
                text: "Cvbel L5",
                points: 0
            },
            {
                text: "The Weeknd",
                points: 70
            },
            {
                text: "manifest",
                points: 100
            },
            {
                text: "Ari Abdul",
                points: 40
            }
        ]
    },

    {
        question: "Aşağıdaki yemeklerden en sevdiğin hangisi?",

        answers: [
            {
                text: "Ispanak",
                points: 100
            },
            {
                text: "Bamya",
                points: 70
            },
            {
                text: "Kıymalı Makarna",
                points: 40
            },
            {
                text: "Mousakka",
                points: 0
            }
        ]
    },

    {
        question: "Aşağıdaki openinglerden en sevdiğin hangisi?",

        answers: [
            {
                text: "Good Morning World!",
                points: 40
            },
            {
                text: "Black Catcher",
                points: 70
            },
            {
                text: "Dai Dai Dai Dai Daisuki na Kimi e♡",
                points: 0
            },
            {
                text: "Love Dramatic",
                points: 100
            }
        ]
    },

    {
        question: "Aşağıdaki eralardan hangisi favorin?",

        answers: [
            {
                text: "2024 Yaz era",
                points: 0
            },
            {
                text: "İstanbul Gezisi era",
                points: 70
            },
            {
                text: "2023 Aralık era",
                points: 100
            },
            {
                text: "2022 Blue Lock era",
                points: 40
            }
        ]
    }
    
];


let currentQuestionIndex = 0;
let score = 0;
let settingsClickCount = 0;


/* Teste Başla butonuna basılınca çalışır. */
startQuizButton.addEventListener("click", function () {
    currentQuestionIndex = 0;
    score = 0;

    startScreen.style.display = "none";
    quizScreen.style.display = "flex";

    showQuestion();
});


function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];

    progressText.textContent =
        `Soru ${currentQuestionIndex + 1} / ${questions.length}`;

    showDifficulty();

    questionText.textContent =
        currentQuestion.question;

    answerButtons.innerHTML = "";

    currentQuestion.answers.forEach(function (answer) {
        const button = document.createElement("button");

        button.textContent = answer.text;
        button.classList.add("answer-button");

        button.addEventListener("click", function () {
            selectAnswer(answer.points);
        });

        answerButtons.appendChild(button);
    });
}
function showDifficulty() {
    difficultyBadge.className = "";

    if (currentQuestionIndex < 4) {
        difficultyBadge.textContent = "Kolay";
        difficultyBadge.classList.add("easy");
    }
    else if (currentQuestionIndex < 7) {
        difficultyBadge.textContent = "Orta";
        difficultyBadge.classList.add("medium");
    }
    else {
        difficultyBadge.textContent = "Zor";
        difficultyBadge.classList.add("hard");
    }
}


function selectAnswer(points) {
    score += points;

    liveScore.textContent = `Puan: ${score}`;

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}
function showResult() {
    quizScreen.style.display = "none";
    resultScreen.style.display = "flex";

    const maximumScore = questions.reduce(function (total, question) {
        const answerPoints = question.answers.map(function (answer) {
            return answer.points;
        });

        const highestPoint = Math.max(...answerPoints);

        return total + highestPoint;
    }, 0);

    resultProfilePicture.src = selectedImageUrl;
    resultUsername.textContent = currentUsername;

    resultScore.textContent = `${score} Puan`;
    resultMessage.textContent = getResultMessage(score);

    if (score === 505) {
    const secretLink = "https://youtu.be/MrmPDUvKyLs?t=176";

    prompt(
        "Gizli bağlantıyı buldun! Linki kopyalayıp yeni sekmede aç:",
        secretLink
    );
}
}
function getResultMessage(score) {
    if (score >= 900) {
        return "🎉CERTIFIED MEF CS🎉";
    }

    if (score >= 700) {
        return "MA MAAAAANNN";
    }

    if (score >= 500) {
        return "nt diyoruz";
    }

    if (score >= 300) {
        return "🫩";
    }

    if (score == 0) {
        return "Bro is NOT miles morales💀"
    }

    return "get the FUCK out of here";
}
restartQuizButton.addEventListener("click", function () {
    currentQuestionIndex = 0;
    score = 0;

    liveScore.textContent = "Puan: 0";

    resultScreen.style.display = "none";
    startScreen.style.display = "flex";

    showQuestion();
});
showIsaacPicture.addEventListener("click", function (event) {
    event.preventDefault();

    isaacPicture.style.display = "block";
    showIsaacPicture.style.display = "none";
});


closeIsaacModal.addEventListener("click", function () {
    isaacModal.classList.remove("visible");

    isaacPicture.style.display = "none";
    showIsaacPicture.style.display = "inline-block";
});
settingsButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        settingsClickCount++;
        if (settingsClickCount > 3) {
            const randomNumber = Math.floor(Math.random() * 10);

            if (randomNumber === 0) {
                darkEventScreen.classList.add("active");
                document.body.style.overflow = "hidden";

                darkEventMusic.currentTime = 0;
                darkEventMusic.volume = 0.6;
                darkEventMusic.play();

                return;
            }
        }

        settingsModal.classList.add("visible");
    });
});

closeSettingsButton.addEventListener("click", function () {
    settingsModal.classList.remove("visible");
});