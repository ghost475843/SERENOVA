function getStoredArray(key) {
    try {
        const storedData = localStorage.getItem(key);
        return storedData ? JSON.parse(storedData) : [];
    } catch (error) {
        console.error("Error reading localStorage:", error);
        return [];
    }
}
// ==========================================
// SERENOVA — MULTI-PAGE JAVASCRIPT
// ==========================================


// MOOD SELECTION

const moodButtons = document.querySelectorAll(".mood-btn");
const recommendation = document.getElementById("recommendation");

const moodActivities = {
    low: {
        title: "It's okay to have difficult days.",
        text: "Try listening to a calming song or writing down one thing you'd like to express today."
    },
    overwhelmed: {
        title: "Let's take one thing at a time.",
        text: "Try a gentle breathing exercise. Breathe comfortably and slowly."
    },
    empty: {
        title: "You don't have to feel anything right now.",
        text: "Try a small creative activity. Draw something or explore a short story."
    },
    tired: {
        title: "You deserve a little rest.",
        text: "Take a screen break, stretch gently or listen to peaceful sounds."
    },
    happy: {
        title: "Let's make this moment interesting!",
        text: "Explore a creative challenge or discover something new today."
    }
};

moodButtons.forEach(button => {
    button.addEventListener("click", () => {

        moodButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const activity = moodActivities[button.dataset.mood];

        if (activity && recommendation) {
            recommendation.innerHTML = `
                <h3>${activity.title}</h3>
                <p>${activity.text}</p>
            `;
        }
    });
});


// ==========================================
// GARDEN VARIABLES & FLOWER COLLECTION
// ==========================================

let growth = Number(localStorage.getItem("restlessGrowth")) || 0;

let currentActivity = localStorage.getItem("currentActivity") || null;

let activityCompleted =
    localStorage.getItem("activityCompleted") === "true";

const flowers = [
    {
        id: "rose",
        name: "Rose",
        emoji: "🌹",
        english: "Love, passion and courage."
    },
    {
        id: "sunflower",
        name: "Sunflower",
        emoji: "🌻",
        english: "Happiness, positivity and hope."
    },
    {
        id: "tulip",
        name: "Tulip",
        emoji: "🌷",
        english: "New beginnings and confidence."
    },
    {
        id: "lavender",
        name: "Lavender",
        emoji: "🪻",
        english: "Peace, calmness and healing."
    },
    {
        id: "daisy",
        name: "Daisy",
        emoji: "🌼",
        english: "Innocence, simplicity and joy."
    },
    {
        id: "cherry",
        name: "Cherry Blossom",
        emoji: "🌸",
        english: "Beauty, change and new beginnings."
    },
    {
        id: "lotus",
        name: "Lotus",
        emoji: "🪷",
        english: "Strength, growth and resilience."
    },
    {
        id: "hibiscus",
        name: "Hibiscus",
        emoji: "🌺",
        english: "Confidence and individuality."
    }
];

let selectedFlower =
    localStorage.getItem("restlessFlower") || "sunflower";


// ==========================================
// GARDEN DISPLAY
// ==========================================

function updateGarden() {

    const plantsContainer = document.getElementById("plants");
    const gardenLevel = document.getElementById("gardenLevel");
    const gardenMessage = document.getElementById("gardenMessage");
    const growthPoints = document.getElementById("growthPoints");

    if (!plantsContainer || !gardenLevel || !gardenMessage || !growthPoints) {
        return;
    }

    const flower = flowers.find(f => f.id === selectedFlower) || flowers[1];

    let stage;
    let size;

    if (growth < 3) {
        stage = "Stage 1 — A Little Seed";
        size = 65;
    } else if (growth < 6) {
        stage = "Stage 2 — Growing Sprout";
        size = 80;
    } else if (growth < 10) {
        stage = "Stage 3 — Growing Plant";
        size = 100;
    } else if (growth < 15) {
        stage = "Stage 4 — Blooming Flower";
        size = 120;
    } else {
        stage = "Stage 5 — Flourishing Garden";
        size = 145;
    }

    plantsContainer.innerHTML = `
        <div class="garden-plant">
            <span style="font-size:${size}px">${flower.emoji}</span>
        </div>
    `;

    gardenLevel.textContent = stage;
    gardenMessage.textContent = "Your " + flower.name + " is growing with you.";
    growthPoints.textContent = growth;
}


// ==========================================
// FLOWER SELECTION SYSTEM
// ==========================================

function setupFlowerGarden() {

    const gardenBox = document.querySelector(".garden-box");

    if (!gardenBox) return;

    if (document.getElementById("flowerPicker")) return;

    const picker = document.createElement("div");
    picker.id = "flowerPicker";
    picker.className = "flower-picker";

    picker.innerHTML = `
        <h3>Choose Your Flower 🌸</h3>

        <p>Pick a flower that feels like you.</p>

        <div class="flower-grid">
            ${flowers.map(flower => `
                <button class="flower-option"
                    data-flower="${flower.id}">

                    <span>${flower.emoji}</span>
                    <small>${flower.name}</small>

                </button>
            `).join("")}
        </div>

        <div class="flower-information" id="flowerInformation">

            <h3 id="flowerTitle"></h3>

            <p id="flowerMeaning"></p>

        </div>
    `;

    const gardenWorld = gardenBox.querySelector(".garden-world");

    gardenBox.insertBefore(picker, gardenWorld);

    picker.querySelectorAll(".flower-option").forEach(button => {

        button.addEventListener("click", () => {

            selectedFlower = button.dataset.flower;

            localStorage.setItem("restlessFlower", selectedFlower);

            showFlowerInformation();
            updateGarden();

        });

    });

    showFlowerInformation();
}


// ==========================================
// FLOWER INFORMATION — ENGLISH ONLY
// ==========================================

function showFlowerInformation() {

    const flower = flowers.find(f => f.id === selectedFlower);

    if (!flower) return;

    const title = document.getElementById("flowerTitle");
    const meaning = document.getElementById("flowerMeaning");

    if (!title || !meaning) return;

    title.textContent = flower.emoji + " " + flower.name;

    meaning.textContent = flower.english;

    document.querySelectorAll(".flower-option").forEach(button => {

        button.classList.toggle(
            "selected-flower",
            button.dataset.flower === selectedFlower
        );

    });
}


// ==========================================
// GARDEN PROGRESS
// ==========================================

function updateProgress(value) {

    const progressFill = document.getElementById("progressFill");
    const progressText = document.getElementById("progressText");
    const remainingText = document.getElementById("remainingText");

    if (!progressFill || !progressText || !remainingText) {
        return;
    }

    const progress = Math.max(0, Math.min(100, value));

    progressFill.style.width = progress + "%";
    progressText.textContent = progress + "% completed";
    remainingText.textContent = (100 - progress) + "% remaining";
}


function startActivity(type) {

    currentActivity = type;
    activityCompleted = false;

    localStorage.setItem("currentActivity", type);
    localStorage.setItem("activityCompleted", "false");

    updateProgress(0);

    const taskTitle = document.getElementById("taskTitle");

    if (taskTitle) {
        taskTitle.textContent =
            "Complete your " + type + " activity to grow your garden 🌱";
    }
}


function completeActivity(type) {

    const savedActivity = localStorage.getItem("currentActivity");
    const alreadyCompleted =
        localStorage.getItem("activityCompleted") === "true";

    if (savedActivity !== type || alreadyCompleted) {
        return;
    }

    currentActivity = type;
    activityCompleted = true;

    localStorage.setItem("activityCompleted", "true");

    updateProgress(100);

    growth++;

    localStorage.setItem("restlessGrowth", growth);

    let activityHistory = getStoredArray("restlessActivityHistory");

    activityHistory.push({
        type: type,
        date: new Date().toLocaleString()
    });

    localStorage.setItem(
        "restlessActivityHistory",
        JSON.stringify(activityHistory)
    );

    updateGarden();

    const taskTitle = document.getElementById("taskTitle");

    if (taskTitle) {
        taskTitle.textContent =
            "Activity completed! Your garden grew! 🌸";
    }

    setTimeout(() => {
        window.location.href = "garden.html";
    }, 2000);
}
// ==========================================
// EXPLORE PAGE
// ==========================================

document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {

        const type = card.dataset.activity;

        if (type === "calm") {
            startActivity("calm");
            window.location.href = "calm.html";
        }

        if (type === "create") {
            startActivity("create");
            window.location.href = "create.html";
        }

        if (type === "escape") {
            startActivity("escape");
            window.location.href = "escape.html";
        }

    });

});


// ==========================================
// CALM PAGE
// ==========================================

const breathingCircle = document.getElementById("breathingCircle");
const breathingText = document.getElementById("breathingText");
const breathingStart = document.getElementById("breathingStart");
const breathingPause = document.getElementById("breathingPause");

let breathingInterval = null;
let breathingPhase = 0;

if (breathingStart && breathingCircle && breathingText) {

    breathingStart.addEventListener("click", () => {

        if (breathingInterval) return;

        const phases = [
            { text: "Breathe In", className: "inhale" },
            { text: "Hold", className: "hold" },
            { text: "Breathe Out", className: "exhale" },
            { text: "Hold", className: "hold" }
        ];

        breathingInterval = setInterval(() => {

            const phase = phases[breathingPhase];

            breathingText.textContent = phase.text;

            breathingCircle.className =
                "breathing-circle " + phase.className;

            breathingPhase = (breathingPhase + 1) % phases.length;

        }, 4000);

    });

}

if (breathingPause) {

    breathingPause.addEventListener("click", () => {

        clearInterval(breathingInterval);
        breathingInterval = null;

        if (breathingText) {
            breathingText.textContent = "Paused";
        }

    });

}


// ==========================================
// CREATE PAGE
// ==========================================

const createPrompt = document.getElementById("createPrompt");
const newPromptButton = document.getElementById("newPrompt");

const creativePrompts = [
    "Write about a moment that made you smile.",
    "If your mood were a colour, what would it be?",
    "Describe your perfect peaceful place.",
    "Write a letter to your future self.",
    "What is one thing you wish people understood about you?",
    "Describe a memory you never want to forget."
];

if (createPrompt && newPromptButton) {

    newPromptButton.addEventListener("click", () => {

        const randomIndex =
            Math.floor(Math.random() * creativePrompts.length);

        createPrompt.textContent = creativePrompts[randomIndex];

    });

}


// ==========================================
// ESCAPE PAGE
// ==========================================

const escapeButtons = document.querySelectorAll(".escape-option");
const escapeMessage = document.getElementById("escapeMessage");

const escapeExperiences = {
    water: "Imagine the sound of gentle waves. Let every wave remind you to slow down and breathe.",
    forest: "Imagine walking through a quiet forest. Listen to the birds and feel the calm around you.",
    mountain: "Imagine standing on a peaceful mountain. Feel the cool breeze and enjoy the open sky."
};

escapeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const place = button.dataset.place;

        if (escapeMessage && escapeExperiences[place]) {

            escapeMessage.textContent = escapeExperiences[place];

        }

    });

});


// ==========================================
// JOURNAL
// ==========================================
const journalText = document.getElementById("journalText");
const journalMood = document.getElementById("journalMood");
const saveJournal = document.getElementById("saveJournal");
const journalEntries = document.getElementById("journalEntries");
const journalMessage = document.getElementById("journalMessage");

// Keep the existing storage key so old entries and Dashboard stats continue working.
let savedEntries = getStoredArray("restlessJournal");


// TODAY'S DATE (optional element in the upgraded journal.html)

const myspaceDate = document.getElementById("myspaceDate");

if (myspaceDate) {
    myspaceDate.textContent = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


// REFLECTION PROMPTS
// Add class="reflection-prompt" to each prompt button in journal.html.

document.querySelectorAll(".reflection-prompt").forEach(prompt => {
    prompt.addEventListener("click", () => {
        if (!journalText) return;

        const question = prompt.dataset.prompt || prompt.textContent.trim();
        const currentText = journalText.value.trim();

        journalText.value = currentText
            ? currentText + "\n\n" + question + "\n"
            : question + "\n\n";

        journalText.focus();
    });
});


// Convert both new and older entry formats into a date key.

function getJournalEntryDay(entry) {
    if (entry.dayKey) return entry.dayKey;

    if (entry.createdAt) {
        const created = new Date(entry.createdAt);
        if (!Number.isNaN(created.getTime())) {
            const y = created.getFullYear();
            const m = String(created.getMonth() + 1).padStart(2, "0");
            const d = String(created.getDate()).padStart(2, "0");
            return `${y}-${m}-${d}`;
        }
    }

    // Older entries only have a locale-formatted date string.
    if (entry.date) {
        const parsed = new Date(entry.date);
        if (!Number.isNaN(parsed.getTime())) {
            const y = parsed.getFullYear();
            const m = String(parsed.getMonth() + 1).padStart(2, "0");
            const d = String(parsed.getDate()).padStart(2, "0");
            return `${y}-${m}-${d}`;
        }
    }

    return "Earlier memories";
}


function formatJournalDay(dayKey) {
    if (dayKey === "Earlier memories") return dayKey;

    const parts = dayKey.split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return dayKey;

    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    const today = getToday();

    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = [
        yesterdayDate.getFullYear(),
        String(yesterdayDate.getMonth() + 1).padStart(2, "0"),
        String(yesterdayDate.getDate()).padStart(2, "0")
    ].join("-");

    if (dayKey === today) return "Today";
    if (dayKey === yesterday) return "Yesterday";

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


// DISPLAY MEMORIES GROUPED BY DATE

function displayJournalEntries() {
    if (!journalEntries) return;

    journalEntries.innerHTML = "";

    const countElement = document.getElementById("memoryCount");
    if (countElement) {
        countElement.textContent = savedEntries.length;
    }

    if (savedEntries.length === 0) {
        journalEntries.textContent =
            "Your memories will appear here. Every thought deserves a little space. 🌿";
        return;
    }

    const groups = new Map();

    savedEntries.forEach((entry, index) => {
        const day = getJournalEntryDay(entry);
        if (!groups.has(day)) groups.set(day, []);
        groups.get(day).push({ entry, index });
    });

    // Newest date first. Preserve the saved order within each date.
    const sortedDays = Array.from(groups.keys()).sort((a, b) => {
        if (a === "Earlier memories") return 1;
        if (b === "Earlier memories") return -1;
        return b.localeCompare(a);
    });

    sortedDays.forEach(day => {
        const dayGroup = document.createElement("section");
        dayGroup.className = "journal-day-group";

        const heading = document.createElement("h3");
        heading.className = "journal-day-heading";
        heading.textContent = formatJournalDay(day);
        dayGroup.appendChild(heading);

        groups.get(day).forEach(({ entry, index }) => {
            const card = document.createElement("article");
            card.className = "journal-entry";

            const topLine = document.createElement("div");
            topLine.className = "journal-entry-top";

            const mood = document.createElement("h4");
            mood.className = "journal-entry-mood";
            mood.textContent = `Mood: ${entry.mood || "Not selected"}`;

            const date = document.createElement("small");
            date.className = "journal-entry-date";
            date.textContent = entry.time || entry.date || "";

            topLine.append(mood, date);

            const content = document.createElement("p");
            content.className = "journal-entry-content";
            content.textContent = entry.text || "";

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "delete-journal-entry";
            deleteButton.textContent = "Delete memory";

            deleteButton.addEventListener("click", () => {
                const confirmed = window.confirm(
                    "Are you sure you want to delete this journal entry?"
                );

                if (!confirmed) return;

                savedEntries.splice(index, 1);
                saveData("restlessJournal", savedEntries);
                displayJournalEntries();

                if (journalMessage) {
                    journalMessage.textContent = "Memory deleted.";
                }
            });

            card.append(topLine, content, deleteButton);
            dayGroup.appendChild(card);
        });

        journalEntries.appendChild(dayGroup);
    });
}


// SAVE TODAY'S ENTRY

if (saveJournal && journalText && journalMood) {
    saveJournal.addEventListener("click", () => {
        const text = journalText.value.trim();

        if (text.length < 3) {
            if (journalMessage) {
                journalMessage.textContent =
                    "Write a little more before saving your thoughts.";
            }
            journalText.focus();
            return;
        }

        const now = new Date();
        const entry = {
            mood: journalMood.value,
            text: text,
            date: now.toLocaleString("en-IN"),
            time: now.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit"
            }),
            createdAt: now.toISOString(),
            dayKey: getToday()
        };

        savedEntries.unshift(entry);
        saveData("restlessJournal", savedEntries);

        // Clear the writing area after a successful save.
        journalText.value = "";

        if (journalMessage) {
            journalMessage.textContent =
                "Your thoughts have been saved. This memory is yours. ❤️";
        }

        displayJournalEntries();
    });
}

displayJournalEntries();


// ==========================================
// INITIALIZE GARDEN
// ==========================================

setupFlowerGarden();
updateGarden();

const savedCompletion =
    localStorage.getItem("activityCompleted") === "true";

updateProgress(savedCompletion ? 100 : 0);

const gardenTaskTitle = document.getElementById("taskTitle");

if (gardenTaskTitle && savedCompletion) {
    gardenTaskTitle.textContent =
        "Activity completed! Your garden grew! 🌸";
}
// ==========================================
// SERENOVA — DAILY CHECK-IN SYSTEM
// ==========================================

const checkinMoodButtons = document.querySelectorAll(".checkin-mood");
const energyButtons = document.querySelectorAll(".energy-btn");
const checkinThought = document.getElementById("checkinThought");
const completeCheckin = document.getElementById("completeCheckin");
const checkinMessage = document.getElementById("checkinMessage");
const checkinHistory = document.getElementById("checkinHistory");

let selectedCheckinMood = "";
let selectedEnergy = "";

let checkinEntries = [];

try {
    checkinEntries = JSON.parse(
        localStorage.getItem("restlessCheckins") || "[]"
    );

    if (!Array.isArray(checkinEntries)) {
        checkinEntries = [];
    }
} catch {
    checkinEntries = [];
}


// SELECT MOOD

checkinMoodButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedCheckinMood = button.dataset.mood;

        checkinMoodButtons.forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

    });

});


// SELECT ENERGY

energyButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedEnergy = button.dataset.energy;

        energyButtons.forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

    });

});


// DISPLAY CHECK-IN HISTORY

function displayCheckinHistory() {

    if (!checkinHistory) return;

    checkinHistory.innerHTML = "";

    if (checkinEntries.length === 0) {

        checkinHistory.textContent =
            "Your daily check-ins will appear here.";

        return;
    }

    checkinEntries.forEach(entry => {

        const card = document.createElement("div");
        card.className = "checkin-entry";

        const heading = document.createElement("h4");
        heading.textContent = "Mood: " + entry.mood;

        const energy = document.createElement("p");
        energy.textContent = "Energy: " + entry.energy;

        const date = document.createElement("small");
        date.textContent = entry.date;

        card.append(heading, energy, date);

        if (entry.thought) {

            const thought = document.createElement("p");
            thought.textContent = entry.thought;

            card.appendChild(thought);
        }

        checkinHistory.appendChild(card);

    });

}


// CHECK IF TODAY'S CHECK-IN ALREADY EXISTS

function checkTodayStatus() {

    if (!completeCheckin) return;

    const today = new Date().toLocaleDateString("en-CA");

    const alreadyCompleted = checkinEntries.some(
        entry => entry.day === today
    );

    if (alreadyCompleted) {

        completeCheckin.disabled = true;

        completeCheckin.textContent = "Today's Check-in Completed ✓";

        checkinMessage.textContent =
            "You've already checked in today. Come back tomorrow!";

    }

}


// COMPLETE CHECK-IN

if (completeCheckin) {

    completeCheckin.addEventListener("click", () => {

        if (!selectedCheckinMood) {

            checkinMessage.textContent =
                "Please select your mood first.";

            return;
        }

        if (!selectedEnergy) {

            checkinMessage.textContent =
                "Please select your energy level.";

            return;
        }

        const today = new Date().toLocaleDateString("en-CA");

        const alreadyCompleted = checkinEntries.some(
            entry => entry.day === today
        );

        if (alreadyCompleted) {

            checkinMessage.textContent =
                "You've already completed today's check-in.";

            completeCheckin.disabled = true;

            return;
        }

        const entry = {

            day: today,

            mood: selectedCheckinMood,

            energy: selectedEnergy,

            thought: checkinThought.value.trim(),

            date: new Date().toLocaleString()

        };

        checkinEntries.unshift(entry);

        localStorage.setItem(
            "restlessCheckins",
            JSON.stringify(checkinEntries)
        );


        // AWARD ONE GROWTH POINT

        growth++;

        localStorage.setItem("restlessGrowth", growth);

        updateGarden();


        // UPDATE MESSAGE

        checkinMessage.textContent =
            "Your check-in is complete! You've earned 1 Garden Growth Point. 🌱";

        completeCheckin.disabled = true;

        completeCheckin.textContent =
            "Today's Check-in Completed ✓";


        displayCheckinHistory();

    });

}


// INITIALIZE CHECK-IN

displayCheckinHistory();
checkTodayStatus();
// ==========================================
// SERENOVA — PERSONAL DASHBOARD
// ==========================================

const dashboardGrowth = document.getElementById("dashboardGrowth");
const dashboardJournal = document.getElementById("dashboardJournal");
const dashboardCheckins = document.getElementById("dashboardCheckins");
const dashboardFlower = document.getElementById("dashboardFlower");

function updateDashboard() {

    if (!dashboardGrowth) return;

    // Growth Points
    const totalGrowth = Number(
        localStorage.getItem("restlessGrowth") || 0
    );

    dashboardGrowth.textContent = totalGrowth;

    // Journal Entries
    let journalEntries = [];

    try {
        journalEntries = JSON.parse(
            localStorage.getItem("restlessJournal") || "[]"
        );

        if (!Array.isArray(journalEntries)) {
            journalEntries = [];
        }
    } catch {
        journalEntries = [];
    }

    dashboardJournal.textContent = journalEntries.length;

    // Daily Check-ins
    let checkinEntries = [];

    try {
        checkinEntries = JSON.parse(
            localStorage.getItem("restlessCheckins") || "[]"
        );

        if (!Array.isArray(checkinEntries)) {
            checkinEntries = [];
        }
    } catch {
        checkinEntries = [];
    }

    dashboardCheckins.textContent = checkinEntries.length;

    // Selected Flower
    const flower = localStorage.getItem("restlessFlower");

    const flowerNames = {
        rose: "🌹 Rose",
        sunflower: "🌻 Sunflower",
        tulip: "🌷 Tulip",
        lavender: "🪻 Lavender",
        daisy: "🌼 Daisy",
        cherry: "🌸 Cherry Blossom",
        lotus: "🪷 Lotus",
        hibiscus: "🌺 Hibiscus"
    };

    dashboardFlower.textContent = flower
        ? (flowerNames[flower] || flower)
        : "Not Selected";
}

updateDashboard();


// ==========================================
// SERENOVA — ACTIVITY HISTORY DASHBOARD
// ==========================================

function updateActivityHistory() {

    const calmCount = document.getElementById("calmCount");
    const createCount = document.getElementById("createCount");
    const escapeCount = document.getElementById("escapeCount");
    const totalActivityCount = document.getElementById("totalActivityCount");

    if (!calmCount) return;

    let history = [];

    try {
        history = JSON.parse(
            localStorage.getItem("restlessActivityHistory") || "[]"
        );

        if (!Array.isArray(history)) {
            history = [];
        }
    } catch {
        history = [];
    }

    const calm = history.filter(item => item.type === "calm").length;
    const create = history.filter(item => item.type === "create").length;
    const escape = history.filter(item => item.type === "escape").length;

    calmCount.textContent = calm;
    createCount.textContent = create;
    escapeCount.textContent = escape;
    totalActivityCount.textContent = history.length;
}

updateActivityHistory();


// ==========================================
// SERENOVA — PERSONAL GROWTH LEVEL
// ==========================================

function updateGrowthLevel() {

    const title = document.getElementById("growthLevelTitle");
    const message = document.getElementById("growthLevelMessage");
    const fill = document.getElementById("growthLevelFill");
    const progress = document.getElementById("growthLevelProgress");

    if (!title || !message || !fill || !progress) return;

    const points = Number(localStorage.getItem("restlessGrowth") || 0);

    let level;
    let description;
    let current;
    let next;
    let percentage;

    if (points < 3) {
        level = "🌱 Little Seed";
        description = "Every journey begins with a single step.";
        current = points;
        next = 3;
        percentage = (current / 3) * 100;

    } else if (points < 6) {
        level = "🌿 Growing Sprout";
        description = "You're beginning to grow. Keep going at your own pace.";
        current = points - 3;
        next = 3;
        percentage = (current / 3) * 100;

    } else if (points < 10) {
        level = "🪴 Growing Plant";
        description = "Your little efforts are taking shape.";
        current = points - 6;
        next = 4;
        percentage = (current / 4) * 100;

    } else if (points < 15) {
        level = "🌸 Blooming Flower";
        description = "Look how far you've come.";
        current = points - 10;
        next = 5;
        percentage = (current / 5) * 100;

    } else {
        level = "🌳 Flourishing Garden";
        description = "You've created something beautiful through your journey.";
        current = points - 15;
        next = 0;
        percentage = 100;
    }

    title.textContent = level;
    message.textContent = description;
    fill.style.width = Math.min(100, percentage) + "%";

    progress.textContent = next === 0
        ? points + " Growth Points — Maximum Level"
        : current + " / " + next + " points towards next level";
}

updateGrowthLevel();


// ==========================================
// MOOD & WELL-BEING INSIGHTS
// ==========================================

function updateMoodInsights() {

    const moodElement = document.getElementById("mostCommonMood");
    const energyElement = document.getElementById("averageEnergy");
    const totalElement = document.getElementById("totalMoodEntries");
    const reflectionElement = document.getElementById("moodReflection");

    if (!moodElement || !energyElement || !totalElement || !reflectionElement) {
        return;
    }

    let checkins = [];

    try {
        checkins = JSON.parse(
            localStorage.getItem("restlessCheckins") || "[]"
        );

        if (!Array.isArray(checkins)) {
            checkins = [];
        }
    } catch {
        checkins = [];
    }

    if (checkins.length === 0) {
        moodElement.textContent = "Not enough data";
        energyElement.textContent = "--";
        totalElement.textContent = "0";
        reflectionElement.textContent =
            "Complete your first Daily Check-in to start understanding your feelings.";
        return;
    }

    // COUNT MOODS
    const moodCounts = {};

    checkins.forEach(entry => {
        if (entry.mood) {
            moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
        }
    });

    const sortedMoods = Object.entries(moodCounts)
        .sort((a, b) => b[1] - a[1]);

    const commonMood = sortedMoods.length
        ? sortedMoods[0][0]
        : "Not available";

    moodElement.textContent = commonMood;

    // CALCULATE AVERAGE ENERGY
    const energyValues = {
        Low: 1,
        Medium: 2,
        High: 3
    };

    const validEnergy = checkins
        .filter(entry => energyValues[entry.energy])
        .map(entry => energyValues[entry.energy]);

    if (validEnergy.length > 0) {
        const average = validEnergy.reduce((a, b) => a + b, 0)
            / validEnergy.length;

        let energyLevel = "Medium";

        if (average < 1.5) {
            energyLevel = "Low";
        } else if (average > 2.5) {
            energyLevel = "High";
        }

        energyElement.textContent = energyLevel;
    } else {
        energyElement.textContent = "--";
    }

    // TOTAL CHECK-INS
    totalElement.textContent = checkins.length;

    // PERSONAL REFLECTION
    const reflections = {
        Happy: "You've recorded moments of happiness. Take time to appreciate the little things.",
        Calm: "You've experienced moments of calm. Remember that you can always make space for a pause.",
        Sad: "It's okay to have difficult days. Your feelings deserve kindness, not judgement.",
        Anxious: "You've recorded feelings of anxiety. Take things one step at a time and be gentle with yourself.",
        Tired: "Rest is productive too. You don't have to be at your best every day.",
        Confused: "It's okay not to have everything figured out. Clarity can take time."
    };

    reflectionElement.textContent =
        reflections[commonMood] ||
        "Every feeling deserves space. Keep checking in with yourself.";
}

updateMoodInsights();


// ==========================================
// INTERACTIVE MOOD TREND GRAPH
// ==========================================

function updateMoodTrendChart() {

    const canvas = document.getElementById("moodTrendChart");

    if (!canvas) return;

    const tooltip = document.getElementById("moodTooltip");
    const tooltipMood = document.getElementById("tooltipMood");
    const tooltipDate = document.getElementById("tooltipDate");
    const tooltipEnergy = document.getElementById("tooltipEnergy");

    let checkins = [];

    try {
        checkins = JSON.parse(
            localStorage.getItem("restlessCheckins") || "[]"
        );

        if (!Array.isArray(checkins)) checkins = [];

    } catch {
        checkins = [];
    }

    const ctx = canvas.getContext("2d");

    const moods = [
        "Happy",
        "Calm",
        "Neutral",
        "Confused",
        "Anxious",
        "Sad",
        "Tired"
    ];

    const moodPositions = {
        Happy: 1,
        Calm: 2,
        Neutral: 3,
        Confused: 4,
        Anxious: 5,
        Sad: 6,
        Tired: 7
    };

    const moodColors = {
        Happy: "#E5B94B",
        Calm: "#79A88B",
        Neutral: "#8C9BA8",
        Confused: "#A58BC4",
        Anxious: "#D99B72",
        Sad: "#7895B8",
        Tired: "#A6A0A0"
    };

    let chartPoints = [];

    function drawChart() {

        const width = canvas.clientWidth;
        const height = 390;
        const ratio = window.devicePixelRatio || 1;

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const data = checkins.slice(0, 7).reverse();

        chartPoints = [];

        if (data.length === 0) {

            ctx.fillStyle = "#777";
            ctx.font = "16px Arial";
            ctx.textAlign = "center";

            ctx.fillText(
                "Complete a Daily Check-in to see your mood journey.",
                width / 2,
                height / 2
            );

            return;
        }

        const left = 90;
        const right = 30;
        const top = 35;
        const bottom = 85;

        const chartWidth = width - left - right;
        const chartHeight = height - top - bottom;

        // GRID AND MOOD LABELS

        moods.forEach((mood, index) => {

            const y = top + (index / 6) * chartHeight;

            ctx.beginPath();
            ctx.strokeStyle = "#e9eee8";
            ctx.lineWidth = 1;

            ctx.moveTo(left, y);
            ctx.lineTo(width - right, y);

            ctx.stroke();

            ctx.fillStyle = "#68756b";
            ctx.font = "14px Arial";
            ctx.textAlign = "right";

            ctx.fillText(mood, left - 12, y + 5);
        });

        // CREATE POINTS

        chartPoints = data.map((entry, index) => {

            const value = moodPositions[entry.mood];

            if (!value) return null;

            const x = data.length === 1
                ? left + chartWidth / 2
                : left + (index / (data.length - 1)) * chartWidth;

            const y = top + ((value - 1) / 6) * chartHeight;

            return {
                x,
                y,
                mood: entry.mood,
                energy: entry.energy || "Not recorded",
                day: entry.day || "",
                date: entry.date || ""
            };

        }).filter(Boolean);

        // CONNECT POINTS

        if (chartPoints.length > 1) {

            ctx.beginPath();
            ctx.strokeStyle = "#78917e";
            ctx.lineWidth = 3;

            chartPoints.forEach((point, index) => {

                if (index === 0) {
                    ctx.moveTo(point.x, point.y);
                } else {
                    ctx.lineTo(point.x, point.y);
                }

            });

            ctx.stroke();
        }

        // DRAW MOOD POINTS AND DATES

        chartPoints.forEach(point => {

            const color = moodColors[point.mood] || "#78917e";

            ctx.beginPath();
            ctx.fillStyle = color + "30";
            ctx.arc(point.x, point.y, 15, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.fillStyle = color;
            ctx.arc(point.x, point.y, 8, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.fillStyle = "#ffffff";
            ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
            ctx.fill();

            // DATE LABEL

            let dateLabel = "Check-in";

            if (point.day) {
                const parts = point.day.split("-");
                if (parts.length === 3) {
                    dateLabel = parts[2] + "/" + parts[1];
                }
            }

            ctx.fillStyle = "#68756b";
            ctx.font = "13px Arial";
            ctx.textAlign = "center";

            ctx.fillText(
                dateLabel,
                point.x,
                height - 30
            );
        });
    }

    // HOVER INTERACTION

    function showTooltip(event) {

        if (!tooltip || chartPoints.length === 0) return;

        const rect = canvas.getBoundingClientRect();

        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        let nearestPoint = null;
        let minDistance = 25;

        chartPoints.forEach(point => {

            const distance = Math.hypot(
                mouseX - point.x,
                mouseY - point.y
            );

            if (distance < minDistance) {
                minDistance = distance;
                nearestPoint = point;
            }

        });

        if (!nearestPoint) {
            tooltip.style.display = "none";
            return;
        }

        tooltipMood.textContent = "Mood: " + nearestPoint.mood;

        tooltipDate.textContent =
            "Date: " + (nearestPoint.day || nearestPoint.date);

        tooltipEnergy.textContent =
            "Energy: " + nearestPoint.energy;

        tooltip.style.display = "block";
    }

    canvas.removeEventListener("pointermove", canvas._moodPointerMove);
    canvas.removeEventListener("pointerleave", canvas._moodPointerLeave);

    canvas._moodPointerMove = showTooltip;

    canvas._moodPointerLeave = () => {
        if (tooltip) tooltip.style.display = "none";
    };

    canvas.addEventListener("pointermove", canvas._moodPointerMove);
    canvas.addEventListener("pointerleave", canvas._moodPointerLeave);

    drawChart();

    if (!canvas.dataset.resizeAttached) {

        window.addEventListener("resize", drawChart);

        canvas.dataset.resizeAttached = "true";
    }
}

updateMoodTrendChart();