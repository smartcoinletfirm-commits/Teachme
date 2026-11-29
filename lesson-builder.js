
/* =========================================================
   LECTUREMOTION AI
   FILE 9: lesson-builder.js
   SMART LESSON ASSEMBLY ENGINE
   ========================================================= */

const LMLessonBuilder = {

    /* -----------------------------------------------------
       MAIN LESSON BUILDER
    ----------------------------------------------------- */

    build(notes, title, settings = {}) {

        const analysis = analyzeLectureNotes(notes);

        const lessonTitle = title && title.trim()
            ? title.trim()
            : "Your Learning Session";

        const scenes = [];

        /* -----------------------------------------------
           SCENE 1 — INTRODUCTION
        ----------------------------------------------- */

        scenes.push({
            title: "Welcome to Your Lesson",
            text: this.createIntroduction(lessonTitle, analysis),
            visual: {
                type: "intro",
                nodes: [
                    lessonTitle,
                    "Understand the concepts",
                    "Apply your knowledge"
                ],
                keywords: analysis.keywords.slice(0, 4)
            }
        });

        /* -----------------------------------------------
           SCENE 2 — LEARNING OBJECTIVES
        ----------------------------------------------- */

        if (analysis.topics.length > 1) {

            scenes.push({
                title: "Learning Objectives",
                text: this.createObjectives(analysis),
                visual: {
                    type: "objectives",
                    nodes: analysis.topics
                        .slice(0, 5)
                        .map(topic => topic.title),
                    keywords: analysis.keywords.slice(0, 5)
                }
            });
        }

        /* -----------------------------------------------
           SCENE 3 — DEFINITIONS
        ----------------------------------------------- */

        if (analysis.definitions.length > 0) {

            scenes.push({
                title: "Understanding Key Definitions",
                text: this.createDefinitions(analysis.definitions),
                visual: {
                    type: "definition",
                    nodes: analysis.definitions.slice(0, 4),
                    keywords: analysis.keywords.slice(0, 6)
                }
            });
        }

        /* -----------------------------------------------
           SCENE 4 — MAIN TOPICS
        ----------------------------------------------- */

        analysis.topics.forEach((topic, index) => {

            const sentences = LMLessonIntelligence
                .getSentences(topic.text);

            const simplified = sentences.map(sentence =>
                LMLessonIntelligence.simplifySentence(sentence)
            );

            scenes.push({
                title: `Topic ${index + 1}: ${topic.title}`,
                text: this.createTopicExplanation(
                    topic,
                    simplified,
                    index
                ),
                visual: {
                    type: this.detectVisualType(topic.text),
                    nodes: this.createTopicNodes(topic.text),
                    keywords: LMLessonIntelligence
                        .extractKeywords(topic.text, 6)
                }
            });
        });

        /* -----------------------------------------------
           SCENE 5 — PRACTICAL EXAMPLES
        ----------------------------------------------- */

        if (analysis.examples.length > 0) {

            scenes.push({
                title: "Practical Examples",
                text: this.createExamples(analysis.examples),
                visual: {
                    type: "example",
                    nodes: analysis.examples.slice(0, 4),
                    keywords: analysis.keywords.slice(0, 5)
                }
            });
        }

        /* -----------------------------------------------
           SCENE 6 — PROCESS
        ----------------------------------------------- */

        if (analysis.processes.length > 0) {

            scenes.push({
                title: "Understanding the Process",
                text: this.createProcesses(analysis.processes),
                visual: {
                    type: "process",
                    nodes: this.createProcessNodes(
                        analysis.processes
                    ),
                    keywords: analysis.keywords.slice(0, 6)
                }
            });
        }

        /* -----------------------------------------------
           SCENE 7 — IMPORTANCE
        ----------------------------------------------- */

        if (analysis.importance.length > 0) {

            scenes.push({
                title: "Why This Topic Matters",
                text: this.createImportance(analysis.importance),
                visual: {
                    type: "importance",
                    nodes: analysis.importance.slice(0, 4),
                    keywords: analysis.keywords.slice(0, 6)
                }
            });
        }

        /* -----------------------------------------------
           SCENE 8 — CHALLENGES
        ----------------------------------------------- */

        if (analysis.challenges.length > 0) {

            scenes.push({
                title: "Challenges and Limitations",
                text: this.createChallenges(analysis.challenges),
                visual: {
                    type: "challenges",
                    nodes: analysis.challenges.slice(0, 4),
                    keywords: analysis.keywords.slice(0, 5)
                }
            });
        }

        /* -----------------------------------------------
           SCENE 9 — SUMMARY
        ----------------------------------------------- */

        scenes.push({
            title: "Lesson Summary",
            text: this.createSummary(analysis),
            visual: {
                type: "summary",
                nodes: this.createSummaryNodes(analysis),
                keywords: analysis.keywords.slice(0, 8)
            }
        });

        /* -----------------------------------------------
           SCENE 10 — EXAM PRACTICE
        ----------------------------------------------- */

        scenes.push({
            title: "Test Your Understanding",
            text: this.createExam(analysis),
            visual: {
                type: "exam",
                nodes: this.createExamQuestions(analysis),
                keywords: analysis.keywords.slice(0, 5)
            }
        });

        return {
            title: lessonTitle,
            scenes,
            analysis,
            settings,
            sceneCount: scenes.length,
            wordCount: analysis.wordCount
        };
    },

    /* -----------------------------------------------------
       INTRODUCTION
    ----------------------------------------------------- */

    createIntroduction(title, analysis) {

        const topicCount = analysis.topics.length;

        return `Welcome to ${title}.

In this lesson, we will explore ${topicCount} major ${
            topicCount === 1 ? "topic" : "topics"
        }.

I will break down the information into understandable sections, `
        + "explain important ideas, and help you connect the concepts "
        + "to practical examples.

By the end of this lesson, you should have a clearer understanding "
        + "of the subject and be better prepared to answer examination questions.";
    },

    /* -----------------------------------------------------
       OBJECTIVES
    ----------------------------------------------------- */

    createObjectives(analysis) {

        const objectives = analysis.topics
            .slice(0, 6)
            .map((topic, index) =>
                `${index + 1}. Understand ${topic.title}.`
            );

        return "By the end of this lesson, you should be able to:\n\n"
            + objectives.join("\n")
            + "\n\nPay attention to the connections between these topics.";
    },

    /* -----------------------------------------------------
       DEFINITIONS
    ----------------------------------------------------- */

    createDefinitions(definitions) {

        return "Let's focus on the important definitions found in your notes.\n\n"
            + definitions.slice(0, 6)
                .map((definition, index) =>
                    `Definition ${index + 1}: ${definition}`
                )
                .join("\n\n")
            + "\n\nUnderstanding these definitions will help you "
            + "follow the rest of the lesson.";
    },

    /* -----------------------------------------------------
       TOPIC EXPLANATION
    ----------------------------------------------------- */

    createTopicExplanation(topic, sentences, index) {

        const intro = `Let's explore topic ${index + 1}, `
            + `${topic.title}.\n\n`;

        const body = sentences
            .map(sentence => sentence.trim())
            .filter(Boolean)
            .join(" ");

        const closing = "\n\nAs you study this section, "
            + "focus on the main idea and how the different "
            + "points relate to one another.";

        return intro + body + closing;
    },

    /* -----------------------------------------------------
       TOPIC VISUAL NODES
    ----------------------------------------------------- */

    createTopicNodes(text) {

        const sentences = LMLessonIntelligence.getSentences(text);

        return sentences
            .slice(0, 4)
            .map(sentence => {
                if (sentence.length > 85) {
                    return sentence.slice(0, 82) + "...";
                }

                return sentence;
            });
    },

    /* -----------------------------------------------------
       VISUAL TYPE DETECTION
    ----------------------------------------------------- */

    detectVisualType(text) {

        if (/\b(first|second|third|step|process|procedure|stage|sequence)\b/i.test(text)) {
            return "process";
        }

        if (/\b(example|for instance|such as|illustration)\b/i.test(text)) {
            return "example";
        }

        if (/\b(importance|benefit|advantage|significance)\b/i.test(text)) {
            return "importance";
        }

        if (/\b(challenge|problem|barrier|limitation|difficulty)\b/i.test(text)) {
            return "challenges";
        }

        if (/\b(principle|rule|guideline|foundation)\b/i.test(text)) {
            return "principles";
        }

        return "concept";
    },

    /* -----------------------------------------------------
       EXAMPLES
    ----------------------------------------------------- */

    createExamples(examples) {

        return "Let's connect the lesson to practical situations.\n\n"
            + examples.slice(0, 5)
                .map((example, index) =>
                    `Example ${index + 1}: ${example}`
                )
                .join("\n\n")
            + "\n\nThink about how these examples demonstrate "
            + "the concepts we have just learned.";
    },

    /* -----------------------------------------------------
       PROCESS EXPLANATION
    ----------------------------------------------------- */

    createProcesses(processes) {

        return "Some concepts are easier to understand when "
            + "we look at how they happen step by step.\n\n"
            + processes.slice(0, 6)
                .map((process, index) =>
                    `Step or process point ${index + 1}: ${process}`
                )
                .join("\n\n")
            + "\n\nRemember the order and understand why "
            + "each step is important.";
    },

    /* -----------------------------------------------------
       PROCESS NODES
    ----------------------------------------------------- */

    createProcessNodes(processes) {

        return processes
            .slice(0, 5)
            .map(process => {
                const clean = process
                    .replace(/[.!?]+$/, "")
                    .trim();

                return clean.length > 45
                    ? clean.slice(0, 42) + "..."
                    : clean;
            });
    },

    /* -----------------------------------------------------
       IMPORTANCE
    ----------------------------------------------------- */

    createImportance(points) {

        return "Why is this topic important?\n\n"
            + points.slice(0, 5).join("\n\n")
            + "\n\nThese points help us understand "
            + "the practical value and relevance of the subject.";
    },

    /* -----------------------------------------------------
       CHALLENGES
    ----------------------------------------------------- */

    createChallenges(points) {

        return "Every subject may have limitations or challenges.\n\n"
            + points.slice(0, 5).join("\n\n")
            + "\n\nWhen revising, remember to discuss both "
            + "the strengths and the challenges of the topic.";
    },

    /* -----------------------------------------------------
       SUMMARY
    ----------------------------------------------------- */

    createSummary(analysis) {

        const points = this.createSummaryNodes(analysis);

        return "Let's recap the main points from this lesson.\n\n"
            + points.map((point, index) =>
                `${index + 1}. ${point}`
            ).join("\n\n")
            + "\n\nReview these points before attempting "
            + "the questions that follow.";
    },

    createSummaryNodes(analysis) {

        const nodes = [];

        if (analysis.definitions.length) {
            nodes.push("Understand the key definitions.");
        }

        if (analysis.topics.length) {
            nodes.push(
                `Review the ${analysis.topics.length} major topic sections.`
            );
        }

        if (analysis.examples.length) {
            nodes.push("Connect theory to practical examples.");
        }

        if (analysis.processes.length) {
            nodes.push("Remember the processes and their sequence.");
        }

        if (analysis.importance.length) {
            nodes.push("Explain the significance and importance.");
        }

        if (analysis.challenges.length) {
            nodes.push("Identify challenges and limitations.");
        }

        if (!nodes.length) {
            nodes.push("Review the main ideas in your notes.");
        }

        return nodes.slice(0, 6);
    },

    /* -----------------------------------------------------
       EXAM QUESTIONS
    ----------------------------------------------------- */

    createExam(analysis) {

        const questions = this.createExamQuestions(analysis);

        return "Before finishing, try answering these revision questions "
            + "without looking at your notes.\n\n"
            + questions.map((question, index) =>
                `Question ${index + 1}: ${question}`
            ).join("\n\n")
            + "\n\nPause the lesson and answer each question "
            + "in your own words.";
    },

    createExamQuestions(analysis) {

        const questions = [];

        if (analysis.definitions.length) {
            questions.push(
                "Define the main concept discussed in this lesson."
            );
        }

        if (analysis.topics.length) {
            questions.push(
                `Explain any two major topics covered in ${analysis.topics[0].title}.`
            );
        }

        if (analysis.importance.length) {
            questions.push(
                "Discuss the importance of the subject and its practical relevance."
            );
        }

        if (analysis.challenges.length) {
            questions.push(
                "Describe two challenges or limitations highlighted in your notes."
            );
        }

        if (analysis.processes.length) {
            questions.push(
                "Explain the process or stages discussed in the lesson."
            );
        }

        questions.push(
            "Summarize the most important lessons you have learned."
        );

        return questions.slice(0, 5);
    }
};

/* =========================================================
   CONNECT TO APP.JS
   Overrides the earlier basic lesson generator.
   ========================================================= */

function generateAILesson(notes, title, settings = {}) {

    const lesson = LMLessonBuilder.build(
        notes,
        title,
        settings
    );

    return lesson.scenes;
}

/* =========================================================
   INITIALIZATION
   ========================================================= */

console.log("LectureMotion AI Smart Lesson Builder loaded.");
  
