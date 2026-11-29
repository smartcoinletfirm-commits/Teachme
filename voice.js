
/* ============================================
   LECTUREMOTION AI
   TEACHER VOICE ENGINE
============================================ */

const LMVoice = {
  voices: [],
  selectedVoice: null,
  speaking: false,
  paused: false,
  rate: 0.92,
  pitch: 1.0,
  volume: 1.0,
  currentUtterance: null
};

/* ============================================
   CHECK VOICE SUPPORT
============================================ */

function voiceSupported() {
  return "speechSynthesis" in window &&
         "SpeechSynthesisUtterance" in window;
}

/* ============================================
   LOAD AVAILABLE VOICES
============================================ */

function loadVoices() {
  if (!voiceSupported()) return [];

  LMVoice.voices = window.speechSynthesis.getVoices();

  return LMVoice.voices;
}

/* ============================================
   FIND TEACHER VOICE
============================================ */

function chooseVoice(gender = "female") {

  const voices = loadVoices();

  if (!voices.length) return null;

  const englishVoices = voices.filter(voice =>
    voice.lang.toLowerCase().startsWith("en")
  );

  const available = englishVoices.length
    ? englishVoices
    : voices;

  const femalePatterns = [
    "female",
    "zira",
    "samantha",
    "victoria",
    "karen",
    "susan",
    "aria",
    "jenny",
    "natasha"
  ];

  const malePatterns = [
    "male",
    "david",
    "mark",
    "james",
    "daniel",
    "george",
    "guy",
    "ryan"
  ];

  const patterns = gender === "male"
    ? malePatterns
    : femalePatterns;

  const preferred = available.find(voice => {
    const name = voice.name.toLowerCase();

    return patterns.some(pattern =>
      name.includes(pattern)
    );
  });

  if (preferred) return preferred;

  return available.find(voice =>
    voice.lang.toLowerCase().startsWith("en")
  ) || available[0];
}

/* ============================================
   INITIALIZE VOICES
============================================ */

function initializeVoiceEngine() {

  if (!voiceSupported()) {
    console.warn("Speech synthesis is not supported.");
    return;
  }

  loadVoices();

  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices();
  };
}

/* ============================================
   SET TEACHER VOICE
============================================ */

function setTeacherVoice(gender = "female") {
  LMVoice.selectedVoice = chooseVoice(gender);

  return LMVoice.selectedVoice;
}

/* ============================================
   CREATE SPEECH
============================================ */

function createSpeech(text, settings = {}) {

  if (!voiceSupported()) {
    console.warn("Speech is not supported by this browser.");
    return null;
  }

  const utterance = new SpeechSynthesisUtterance(
    String(text || "")
  );

  const gender = settings.gender || "female";

  const voice = setTeacherVoice(gender);

  if (voice) {
    utterance.voice = voice;
    utter.lang = voice.lang;
  } else {
    utter.lang = "en-US";
  }

  utterance.rate = settings.rate || LMVoice.rate;
  utterance.pitch = settings.pitch || LMVoice.pitch;
  utter.volume = settings.volume ?? LMVoice.volume;

  return utterance;
}

/* ============================================
   SPEAK TEXT
============================================ */

function speakText(text, onComplete = null, settings = {}) {

  stopSpeech();

  const utterance = createSpeech(text, settings);

  if (!utterance) {
    if (onComplete) onComplete();
    return;
  }

  LMVoice.currentUtterance = utterance;
  LMVoice.speaking = true;
  LMVoice.paused = false;

  utterance.onstart = () => {
    LMVoice.speaking = true;
    LMVoice.paused = false;

    updateSpeakingUI(true);
  };

  utterance.onend = () => {
    LMVoice.speaking = false;
    LMVoice.paused = false;
    LMVoice.currentUtterance = null;

    updateSpeakingUI(false);

    if (onComplete) {
      onComplete();
    }
  };

  utterance.onerror = event => {
    console.warn("Voice error:", event.error);

    LMVoice.speaking = false;
    LMVoice.paused = false;

    updateSpeakingUI(false);

    if (onComplete) {
      onComplete();
    }
  };

  window.speechSynthesis.speak(utterance);
}

/* ============================================
   PAUSE SPEECH
============================================ */

function pauseSpeech() {

  if (!voiceSupported()) return;

  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.pause();

    LMVoice.paused = true;

    updateSpeakingUI(false);
  }
}

/* ============================================
   RESUME SPEECH
============================================ */

function resumeSpeech() {

  if (!voiceSupported()) return;

  if (window.speechSynthesis.paused) {
    window.speechSynthesis.resume();

    LMVoice.paused = false;

    updateSpeakingUI(true);
  }
}

/* ============================================
   STOP SPEECH
============================================ */

function stopSpeech() {

  if (!voiceSupported()) return;

  window.speechSynthesis.cancel();

  LMVoice.speaking = false;
  LMVoice.paused = false;
  LMVoice.currentUtterance = null;

  updateSpeakingUI(false);
}

/* ============================================
   SPEAKING UI
============================================ */

function updateSpeakingUI(isSpeaking) {

  if (typeof teacherAvatar === "undefined") return;

  if (isSpeaking) {
    teacherAvatar.classList.add("speaking");
  } else {
    teacherAvatar.classList.remove("speaking");
  }

  if (typeof stageCaption !== "undefined") {
    stageCaption.textContent = isSpeaking
      ? "Your AI teacher is explaining..."
      : "Your AI teacher is ready.";
  }
}

/* ============================================
   CHANGE SPEECH SPEED
============================================ */

function setSpeechRate(rate) {

  LMVoice.rate = Math.max(0.6, Math.min(1.5, Number(rate)));

}

/* ============================================
   CHANGE PITCH
============================================ */

function setSpeechPitch(pitch) {

  LMVoice.pitch = Math.max(0.5, Math.min(2, Number(pitch)));

}

/* ============================================
   CHANGE VOLUME
============================================ */

function setSpeechVolume(volume) {

  LMVoice.volume = Math.max(0, Math.min(1, Number(volume)));

}

/* ============================================
   TEST TEACHER VOICE
============================================ */

function testTeacherVoice(gender = "female") {

  const sample =
    "Hello! Welcome to LectureMotion AI. " +
    "I will be your personal teacher. " +
    "Together, we will break down difficult concepts, " +
    "understand important ideas, and prepare you for your examinations.";

  speakText(sample, null, {
    gender,
    rate: 0.9,
    pitch: 1.0
  });

}

/* ============================================
   GET AVAILABLE VOICES
============================================ */

function getAvailableVoices() {
  loadVoices();

  return LMVoice.voices.map(voice => ({
    name: voice.name,
    language: voice.lang,
    local: voice.localService
  }));
}

/* ============================================
   INITIALIZE
============================================ */

initializeVoiceEngine();
