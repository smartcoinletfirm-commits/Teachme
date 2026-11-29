
/* ============================================
   LECTUREMOTION AI
   APP CONTROLLER
============================================ */

const LM = {
  notes: "",
  title: "",
  scenes: [],
  currentScene: 0,
  isPlaying: false,
  wordCount: 0,
  playbackRate: 1,
  timer: null
};

/* ============================================
   ELEMENT REFERENCES
============================================ */

const lessonTitleInput = document.getElementById("lessonTitle");
const notesInput = document.getElementById("notesInput");
const wordCountElement = document.getElementById("wordCount");

const clearNotesButton = document.getElementById("clearNotes");
const generateButton = document.getElementById("generateLesson");

const lessonSection = document.getElementById("lessonSection");
const generatedTitle = document.getElementById("generatedTitle");
const closeLessonButton = document.getElementById("closeLesson");

const sceneNumber = document.getElementById("sceneNumber");
const sceneHeading = document.getElementById("sceneHeading");
const sceneText = document.getElementById("sceneText");
const sceneVisual = document.getElementById("sceneVisual");

const teacherAvatar = document.getElementById("teacherAvatar");
const stageCaption = document.getElementById("stageCaption");

const previousSceneButton = document.getElementById("previousScene");
const nextSceneButton = document.getElementById("nextScene");
const playLessonButton = document.getElementById("playLesson");

const sceneCounter = document.getElementById("sceneCounter");
const lessonStatus = document.getElementById("lessonStatus");
const sceneProgress = document.getElementById("sceneProgress");

/* ============================================
   NOTE WORD COUNT
============================================ */

function updateWordCount() {
  const text = notesInput.value.trim();

  LM.wordCount = text
    ? text.split(/\s+/).filter(Boolean).length
    : 0;

  wordCountElement.textContent = `${LM.wordCount} words`;
}

notesInput.addEventListener("input", updateWordCount);

/* ============================================
   CLEAR NOTES
============================================ */

clearNotesButton.addEventListener("click", () => {
  notesInput.value = "";
  lessonTitleInput.value = "";

  updateWordCount();

  stopLesson();

  lessonSection.classList.add("hidden");

  notesInput.focus();
});

/* ============================================
   SAMPLE NOTES
============================================ */

function loadSampleNotes() {
  lessonTitleInput.value = "Introduction to Social Policy";

  notesInput.value = `
Social policy refers to the principles, decisions and actions
adopted by governments to promote people's welfare and address
social problems.

Objectives of social policy include poverty reduction,
promotion of social justice, protection of vulnerable groups,
improvement of living standards and promotion of equality.

Social policy is important in social work because it guides
service delivery, protects human rights, promotes advocacy,
empowers communities and helps social workers address
social problems.

Examples of social policy in Kenya include education policies,
healthcare policies, child protection policies and social
protection programmes.
  `.trim();

  updateWordCount();
}

/* ============================================
   GENERATE LESSON
============================================ */

generateButton.addEventListener("click", async () => {
  const notes = notesInput.value.trim();
  const title = lessonTitleInput.value.trim();

  if (!notes) {
    alert("Please paste your lecture notes first.");
    notesInput.focus();
    return;
  }

  LM.notes = notes;
  LM.title = title || "Your Teaching Lesson";

  generateButton.disabled = true;
  generateButton.innerHTML = "⏳ Preparing your lesson...";

  try {
    let generatedScenes;

    if (typeof generateAILesson === "function") {
      generatedScenes = await generateAILesson(
        LM.notes,
        LM.title,
        getLessonSettings()
      );
    } else {
      generatedScenes = createBasicLesson(LM.notes, LM.title);
    }

    LM.scenes = generatedScenes || [];
    LM.currentScene = 0;

    if (!LM.scenes.length) {
      throw new Error("No teaching scenes were generated.");
    }

    generatedTitle.textContent = LM.title;

    lessonSection.classList.remove("hidden");

    renderScene(0);

    lessonSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  } catch (error) {
    console.error("Lesson generation error:", error);

    alert(
      "We could not generate your lesson. Please try again."
    );

  } finally {
    generateButton.disabled = false;
    generateButton.innerHTML = "✨ Generate teaching lesson";
  }
});

/* ============================================
   LESSON SETTINGS
============================================ */

function getLessonSettings() {
  return {
    duration: document.getElementById("lessonDuration").value,
    style: document.getElementById("teachingStyle").value,
    voice: document.getElementById("teacherVoice").value
  };
}

/* ============================================
   BASIC LESSON GENERATOR
============================================ */

function createBasicLesson(notes, title) {
  const paragraphs = notes
    .split(/\n+/)
    .map(p => p.trim())
    .filter(Boolean);

  const scenes = [];

  scenes.push({
    heading: title,
    text: `Welcome to today's lesson. We will be learning about ${title}. Pay attention to the key concepts as we go through the lesson.`,
    visual: {
      type: "intro",
      label: title
    }
  });

  paragraphs.forEach((paragraph, index) => {
    scenes.push({
      heading: `Key Concept ${index + 1}`,
      text: paragraph,
      visual: {
        type: "concept",
        label: extractShortLabel(paragraph)
      }
    });
  });

  scenes.push({
    heading: "Lesson Summary",
    text: "You have completed this lesson. Review the main concepts and try explaining them in your own words.",
    visual: {
      type: "summary",
      label: "REVISION"
    }
  });

  return scenes;
}

/* ============================================
   LABEL EXTRACTION
============================================ */

function extractShortLabel(text) {
  const clean = text
    .replace(/[^\w\s]/g, "")
    .trim();

  const words = clean.split(/\s+/).filter(Boolean);

  return words.slice(0, 5).join(" ") || "KEY CONCEPT";
}

/* ============================================
   RENDER SCENE
============================================ */

function renderScene(index) {
  if (!LM.scenes.length) return;

  index = Math.max(
    0,
    Math.min(index, LM.scenes.length - 1)
  );

  LM.currentScene = index;

  const scene = LM.scenes[index];

  sceneNumber.textContent =
    `SCENE ${String(index + 1).padStart(2, "0")}`;

  sceneHeading.textContent = scene.heading || "Lesson Concept";

  sceneText.textContent = scene.text || "";

  sceneCounter.textContent =
    `Scene ${index + 1} of ${LM.scenes.length}`;

  sceneProgress.style.width =
    `${((index + 1) / LM.scenes.length) * 100}%`;

  lessonStatus.textContent = LM.isPlaying
    ? "Playing"
    : "Ready";

  stageCaption.textContent =
    `Learning: ${scene.heading || "Lesson Concept"}`;

  if (typeof renderVisual === "function") {
    renderVisual(scene.visual, scene);
  } else {
    sceneVisual.innerHTML = `
      <div class="visual-node">
        ${escapeHTML(scene.visual?.label || "KEY CONCEPT")}
      </div>
      <div class="visual-arrow">↓</div>
      <div class="visual-node secondary-node">
        UNDERSTAND
      </div>
    `;
  }

  if (typeof updateTeacher === "function") {
    updateTeacher(getLessonSettings().voice);
  }
}

/* ============================================
   NEXT SCENE
============================================ */

nextSceneButton.addEventListener("click", () => {
  if (!LM.scenes.length) return;

  stopLesson();

  if (LM.currentScene < LM.scenes.length - 1) {
    renderScene(LM.currentScene + 1);
  }
});

/* ============================================
   PREVIOUS SCENE
============================================ */

previousSceneButton.addEventListener("click", () => {
  if (!LM.scenes.length) return;

  stopLesson();

  if (LM.currentScene > 0) {
    renderScene(LM.currentScene - 1);
  }
});

/* ============================================
   PLAY LESSON
============================================ */

playLessonButton.addEventListener("click", () => {
  if (!LM.scenes.length) return;

  if (LM.isPlaying) {
    stopLesson();
  } else {
    startLesson();
  }
});

/* ============================================
   START PLAYBACK
============================================ */

function startLesson() {
  if (!LM.scenes.length) return;

  LM.isPlaying = true;

  playLessonButton.textContent = "⏸ Pause lesson";

  lessonStatus.textContent = "Playing";

  playCurrentScene();
}

/* ============================================
   PLAY CURRENT SCENE
============================================ */

function playCurrentScene() {
  if (!LM.isPlaying) return;

  const scene = LM.scenes[LM.currentScene];

  if (!scene) {
    stopLesson();
    return;
  }

  renderScene(LM.currentScene);

  const narration = scene.text || scene.heading || "";

  if (typeof speakText === "function") {
    speakText(narration, () => {
      if (!LM.isPlaying) return;

      advancePlayback();
    });
  } else {
    LM.timer = setTimeout(() => {
      advancePlayback();
    }, 6000);
  }
}

/* ============================================
   ADVANCE PLAYBACK
============================================ */

function advancePlayback() {
  if (!LM.isPlaying) return;

  if (LM.currentScene < LM.scenes.length - 1) {
    LM.currentScene++;

    playCurrentScene();
  } else {
    stopLesson();

    lessonStatus.textContent = "Lesson completed";

    stageCaption.textContent =
      "Congratulations! You have completed this lesson.";
  }
}

/* ============================================
   STOP PLAYBACK
============================================ */

function stopLesson() {
  LM.isPlaying = false;

  if (LM.timer) {
    clearTimeout(LM.timer);
    LM.timer = null;
  }

  if (typeof stopSpeech === "function") {
    stopSpeech();
  }

  playLessonButton.textContent = "▶ Play lesson";

  lessonStatus.textContent = "Ready";
}

/* ============================================
   ESCAPE HTML
============================================ */

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* ============================================
   APP START
============================================ */

updateWordCount();

/* Uncomment this line if you want sample notes
   to load automatically during testing */

// loadSampleNotes();
