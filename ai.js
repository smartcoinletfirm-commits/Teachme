
/* ============================================
   LECTUREMOTION AI
   INTELLIGENT LESSON ENGINE
============================================ */

async function generateAILesson(notes, title, settings = {}) {

  if (!notes || !notes.trim()) {
    throw new Error("No notes provided.");
  }

  const duration = Number(settings.duration || 5);
  const style = settings.style || "visual";

  const cleanNotes = cleanNotesText(notes);

  const paragraphs = splitIntoTopics(cleanNotes);

  const scenes = [];

  /* ==========================================
     INTRODUCTION SCENE
  ========================================== */

  scenes.push({
    type: "introduction",
    heading: title || "Introduction",
    text: createIntroduction(title, paragraphs, style),
    visual: {
      type: "intro",
      label: title || "TODAY'S LESSON",
      highlights: extractHighlights(cleanNotes)
    }
  });

  /* ==========================================
     TOPIC SCENES
  ========================================== */

  paragraphs.forEach((paragraph, index) => {

    const topic = detectTopic(paragraph, index);

    scenes.push({
      type: "concept",
      heading: topic.title,
      text: createExplanation(paragraph, topic, style),
      visual: {
        type: topic.visualType,
        label: topic.title,
        keywords: topic.keywords,
        highlights: extractHighlights(paragraph),
        nodes: createVisualNodes(paragraph, topic)
      }
    });

  });

  /* ==========================================
     EXAMPLE SCENE
  ========================================== */

  const exampleText = createPracticalExample(cleanNotes, title);

  scenes.push({
    type: "example",
    heading: "Real-Life Application",
    text: exampleText,
    visual: {
      type: "example",
      label: "REAL LIFE",
      keywords: ["APPLICATION", "PRACTICE"],
      nodes: [
        "THEORY",
        "REAL LIFE",
        "SOLUTION"
      ]
    }
  });

  /* ==========================================
     SUMMARY SCENE
  ========================================== */

  scenes.push({
    type: "summary",
    heading: "Lesson Summary",
    text: createSummary(paragraphs),
    visual: {
      type: "summary",
      label: "REMEMBER",
      keywords: extractHighlights(cleanNotes),
      nodes: createSummaryNodes(paragraphs)
    }
  });

  /* ==========================================
     EXAM SCENE
  ========================================== */

  scenes.push({
    type: "exam",
    heading: "Test Your Understanding",
    text: createExamQuestion(paragraphs),
    visual: {
      type: "exam",
      label: "YOUR TURN",
      keywords: ["THINK", "EXPLAIN", "REVISE"],
      nodes: [
        "QUESTION",
        "THINK",
        "ANSWER"
      ]
    }
  });

  return scenes;
}

/* ============================================
   CLEAN NOTES
============================================ */

function cleanNotesText(text) {

  return text
    .replace(/\r/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/* ============================================
   SPLIT NOTES INTO TOPICS
============================================ */

function splitIntoTopics(text) {

  let parts = text
    .split(/\n\s*\n/)
    .map(part => part.trim())
    .filter(part => part.length > 15);

  if (parts.length <= 1) {

    parts = text
      .split(/(?<=[.!?])\s+(?=[A-Z])/)
      .map(part => part.trim())
      .filter(part => part.length > 15);

  }

  if (!parts.length) {
    parts = [text];
  }

  return parts.slice(0, 20);
}

/* ============================================
   INTRODUCTION
============================================ */

function createIntroduction(title, paragraphs, style) {

  const topic = title || "this topic";

  const opening = {
    visual:
      `Welcome to this lesson on ${topic}. ` +
      `We are going to break this topic into manageable sections, ` +
      `understand the main ideas, and connect theory to practical examples.`,

    classroom:
      `Welcome to today's class. Our topic is ${topic}. ` +
      `As we go through this lesson, pay attention to the important concepts, ` +
      `because understanding them will help you answer examination questions.`,

    storytelling:
      `Imagine that you are encountering ${topic} in real life. ` +
      `Today, we will explore what it means, why it matters, ` +
      `and how it applies to the world around us.`,

    whiteboard:
      `Welcome. Today we are going to build our understanding of ${topic} ` +
      `step by step. We will identify the main ideas and connect them together.`,

    exam:
      `Welcome to your exam preparation lesson on ${topic}. ` +
      `We will focus on understanding the key concepts, remembering important points, ` +
      `and preparing you to explain them clearly in a CAT or examination.`
  };

  return opening[style] || opening.visual;
}

/* ============================================
   DETECT TOPIC
============================================ */

function detectTopic(paragraph, index) {

  const text = paragraph.toLowerCase();

  let title = `Key Concept ${index + 1}`;
  let visualType = "concept";

  if (
    text.includes("definition") ||
    text.includes("refers to") ||
    text.includes("is defined as") ||
    text.includes("means ")
  ) {
    title = "Understanding the Definition";
    visualType = "definition";
  }

  else if (
    text.includes("objective") ||
    text.includes("aim") ||
    text.includes("goal")
  ) {
    title = "Objectives and Goals";
    visualType = "objectives";
  }

  else if (
    text.includes("importance") ||
    text.includes("important") ||
    text.includes("benefit")
  ) {
    title = "Importance of the Topic";
    visualType = "importance";
  }

  else if (
    text.includes("challenge") ||
    text.includes("problem") ||
    text.includes("barrier")
  ) {
    title = "Challenges and Problems";
    visualType = "challenges";
  }

  else if (
    text.includes("principle") ||
    text.includes("principles")
  ) {
    title = "Core Principles";
    visualType = "principles";
  }

  else if (
    text.includes("example") ||
    text.includes("such as") ||
    text.includes("for instance")
  ) {
    title = "Examples and Applications";
    visualType = "example";
  }

  else if (
    text.includes("process") ||
    text.includes("steps") ||
    text.includes("stage")
  ) {
    title = "Process and Steps";
    visualType = "process";
  }

  const keywords = extractHighlights(paragraph);

  return {
    title,
    visualType,
    keywords
  };
}

/* ============================================
   EXPLANATION ENGINE
============================================ */

function createExplanation(paragraph, topic, style) {

  const cleaned = paragraph.trim();

  const prefix = {

    visual:
      "Let's break this idea down clearly. ",

    classroom:
      "Now, let's understand this concept carefully. ",

    storytelling:
      "To understand this better, let's connect it to a practical situation. ",

    whiteboard:
      "Let's look at this step by step. ",

    exam:
      "This is an important concept to understand for your examination. "

  };

  const intro = prefix[style] || prefix.visual;

  const conclusion =
    " The key takeaway is to understand the meaning of this concept " +
    "and how it connects to the broader topic.";

  return intro + cleaned + conclusion;
}

/* ============================================
   HIGHLIGHT EXTRACTION
============================================ */

function extractHighlights(text) {

  const words = text
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter(word => word.length >= 6);

  const stopWords = [
    "through",
    "because",
    "therefore",
    "however",
    "between",
    "important",
    "should",
    "their",
    "these",
    "those",
    "people",
    "during",
    "social",
    "provide",
    "promote"
  ];

  const unique = [];

  words.forEach(word => {

    const normalized = word.toLowerCase();

    if (
      !stopWords.includes(normalized) &&
      !unique.some(item => item.toLowerCase() === normalized)
    ) {
      unique.push(word);
    }

  });

  return unique.slice(0, 6);
}

/* ============================================
   VISUAL NODES
============================================ */

function createVisualNodes(paragraph, topic) {

  const keywords = topic.keywords || [];

  if (keywords.length >= 3) {
    return keywords.slice(0, 4);
  }

  return [
    topic.title,
    "UNDERSTAND",
    "APPLY"
  ];
}

/* ============================================
   PRACTICAL EXAMPLE
============================================ */

function createPracticalExample(notes, title) {

  const subject = title || "this topic";

  return (
    `Let's apply ${subject} in a real-life situation. ` +
    `Imagine a community experiencing a challenge related to the ideas ` +
    `we have studied. Using the knowledge from these notes, a professional ` +
    `would identify the problem, understand the people affected, ` +
    `consider available resources, and develop an appropriate response. ` +
    `This is how theoretical knowledge becomes practical understanding.`
  );
}

/* ============================================
   SUMMARY
============================================ */

function createSummary(paragraphs) {

  const points = paragraphs
    .slice(0, 5)
    .map((paragraph, index) => {
      return `Point ${index + 1}: ${paragraph}`;
    });

  return (
    "Let's quickly revise the major ideas from today's lesson. " +
    points.join(". ") +
    ". Focus on understanding the meaning of each point " +
    "rather than memorizing words without understanding."
    );
}

/* ============================================
   SUMMARY NODES
============================================ */

function createSummaryNodes(paragraphs) {

  return paragraphs
    .slice(0, 4)
    .map((paragraph, index) => {
      return `KEY POINT ${index + 1}`;
    });
}

/* ============================================
   EXAM QUESTION
============================================ */

function createExamQuestion(paragraphs) {

  if (!paragraphs.length) {
    return "Explain what you have learned from this topic.";
  }

  const first = paragraphs[0];

  return (
    "CAT PRACTICE QUESTION: " +
    "Explain the major concepts covered in this lesson. " +
    "Discuss their importance and provide relevant practical examples. " +
    "Use your own words and organize your answer clearly."
  );
}
