
/* =========================================================
   LECTUREMOTION AI — VISUAL ENGINE
   FILE: visuals.js
   ========================================================= */

const LMVisuals = {
    colors: [
        "#10b981",
        "#3b82f6",
        "#8b5cf6",
        "#f59e0b",
        "#ec4899",
        "#06b6d4"
    ],

    createElement(tag, className = "", text = "") {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text) {
            element.textContent = text;
        }

        return element;
    },

    clear(container) {
        container.replaceChildren();
    },

    createCard(title, description, color) {
        const card = this.createElement("div", "lm-visual-card");

        card.style.borderTop = `4px solid ${color}`;

        const heading = this.createElement(
            "h3",
            "lm-visual-card-title",
            title
        );

        const paragraph = this.createElement(
            "p",
            "lm-visual-card-text",
            description
        );

        card.append(heading, paragraph);

        return card;
    },

    createNode(text, index) {
        const node = this.createElement("div", "lm-node");

        node.style.setProperty(
            "--node-color",
            this.colors[index % this.colors.length]
        );

        node.textContent = text;

        return node;
    },

    createArrow() {
        return this.createElement("div", "lm-arrow", "➜");
    },

    createLabel(text) {
        return this.createElement("div", "lm-visual-label", text);
    },

    createKeyword(text, index) {
        const keyword = this.createElement(
            "span",
            "lm-keyword"
        );

        keyword.style.setProperty(
            "--keyword-color",
            this.colors[index % this.colors.length]
        );

        keyword.textContent = text;

        return keyword;
    },

    /* =====================================================
       KEYWORDS
       ===================================================== */

    renderKeywords(container, keywords) {
        const section = this.createElement(
            "div",
            "lm-keywords-section"
        );

        section.append(
            this.createLabel("KEY CONCEPTS")
        );

        const keywordContainer = this.createElement(
            "div",
            "lm-keywords-container"
        );

        keywords.forEach((keyword, index) => {
            keywordContainer.append(
                this.createKeyword(keyword, index)
            );
        });

        section.append(keywordContainer);

        container.append(section);
    },

    /* =====================================================
       CONCEPT CARDS
       ===================================================== */

    renderConceptCards(container, nodes) {
        const grid = this.createElement(
            "div",
            "lm-concept-grid"
        );

        nodes.forEach((node, index) => {
            grid.append(
                this.createCard(
                    node,
                    "Important concept to understand and remember.",
                    this.colors[index % this.colors.length]
                )
            );
        });

        container.append(grid);
    },

    /* =====================================================
       PROCESS FLOW
       ===================================================== */

    renderProcess(container, nodes) {
        const processContainer = this.createElement(
            "div",
            "lm-process-container"
        );

        const processLabel = this.createLabel(
            "HOW IT WORKS"
        );

        const processFlow = this.createElement(
            "div",
            "lm-process-flow"
        );

        nodes.forEach((node, index) => {
            processFlow.append(
                this.createNode(node, index)
            );

            if (index !== nodes.length - 1) {
                processFlow.append(
                    this.createArrow()
                );
            }
        });

        processContainer.append(
            processLabel,
            processFlow
        );

        container.append(processContainer);
    },

    /* =====================================================
       SUMMARY VISUAL
       ===================================================== */

    renderSummary(container, nodes) {
        const summaryContainer = this.createElement(
            "div",
            "lm-summary-container"
        );

        summaryContainer.append(
            this.createLabel("LESSON RECAP")
        );

        const summaryGrid = this.createElement(
            "div",
            "lm-summary-grid"
        );

        nodes.forEach((node, index) => {
            const item = this.createElement(
                "div",
                "lm-summary-item"
            );

            const number = this.createElement(
                "span",
                "lm-summary-number",
                String(index + 1).padStart(2, "0")
            );

            const text = this.createElement(
                "span",
                "lm-summary-text",
                node
            );

            item.append(number, text);

            summaryGrid.append(item);
        });

        summaryContainer.append(summaryGrid);

        container.append(summaryContainer);
    },

    /* =====================================================
       EXAMPLE VISUAL
       ===================================================== */

    renderExample(container, nodes) {
        const exampleBox = this.createElement(
            "div",
            "lm-example-box"
        );

        exampleBox.append(
            this.createLabel("REAL-LIFE EXAMPLE")
        );

        const exampleGrid = this.createElement(
            "div",
            "lm-example-grid"
        );

        nodes.forEach((node, index) => {
            const exampleCard = this.createElement(
                "div",
                "lm-example-card"
            );

            const icon = this.createElement(
                "div",
                "lm-example-icon",
                index === 0 ? "💡" : "📌"
            );

            const text = this.createElement(
                "div",
                "lm-example-text",
                node
            );

            exampleCard.append(icon, text);

            exampleGrid.append(exampleCard);
        });

        exampleBox.append(exampleGrid);

        container.append(exampleBox);
    },

    /* =====================================================
       DEFINITION VISUAL
       ===================================================== */

    renderDefinition(container, nodes) {
        const definitionContainer = this.createElement(
            "div",
            "lm-definition-container"
        );

        definitionContainer.append(
            this.createLabel("UNDERSTANDING THE CONCEPT")
        );

        const mainDefinition = this.createElement(
            "div",
            "lm-definition-main",
            nodes[0] || "Understanding the main concept."
        );

        definitionContainer.append(mainDefinition);

        if (nodes.length > 1) {
            const supporting = this.createElement(
                "div",
                "lm-definition-support"
            );

            nodes.slice(1, 4).forEach((node, index) => {
                supporting.append(
                    this.createNode(node, index)
                );
            });

            definitionContainer.append(supporting);
        }

        container.append(definitionContainer);
    },

    /* =====================================================
       OBJECTIVES VISUAL
       ===================================================== */

    renderObjectives(container, nodes) {
        const objectivesContainer = this.createElement(
            "div",
            "lm-objectives-container"
        );

        objectivesContainer.append(
            this.createLabel("WHAT YOU WILL LEARN")
        );

        nodes.forEach((node, index) => {
            const objective = this.createElement(
                "div",
                "lm-objective-item"
            );

            const check = this.createElement(
                "span",
                "lm-objective-check",
                "✓"
            );

            const text = this.createElement(
                "span",
                "lm-objective-text",
                node
            );

            objective.append(check, text);

            objectivesContainer.append(objective);
        });

        container.append(objectivesContainer);
    },

    /* =====================================================
       EXAM VISUAL
       ===================================================== */

    renderExam(container, nodes) {
        const examContainer = this.createElement(
            "div",
            "lm-exam-container"
        );

        examContainer.append(
            this.createLabel("TEST YOUR UNDERSTANDING")
        );

        const questionBox = this.createElement(
            "div",
            "lm-exam-question"
        );

        questionBox.textContent =
            nodes[0] || "Explain the main concept of this lesson.";

        const hint = this.createElement(
            "div",
            "lm-exam-hint",
            "Pause the lesson and try answering this question yourself."
        );

        const examIcon = this.createElement(
            "div",
            "lm-exam-icon",
            "🧠"
        );

        examContainer.append(
            examIcon,
            questionBox,
            hint
        );

        container.append(examContainer);
    },

    /* =====================================================
       CHALLENGE VISUAL
       ===================================================== */

    renderChallenges(container, nodes) {
        const challengeContainer = this.createElement(
            "div",
            "lm-challenge-container"
        );

        challengeContainer.append(
            this.createLabel("THINK CRITICALLY")
        );

        nodes.forEach((node, index) => {
            const challenge = this.createElement(
                "div",
                "lm-challenge-item"
            );

            const number = this.createElement(
                "div",
                "lm-challenge-number",
                String(index + 1)
            );

            const text = this.createElement(
                "div",
                "lm-challenge-text",
                node
            );

            challenge.append(number, text);

            challengeContainer.append(challenge);
        });

        container.append(challengeContainer);
    },

    /* =====================================================
       GENERIC VISUAL
       ===================================================== */

    renderGeneric(container, nodes) {
        this.renderConceptCards(container, nodes);
    }
};

/* =========================================================
   MAIN VISUAL RENDERER
   Called by app.js
   ========================================================= */

function renderVisual(visual, scene) {
    const container = document.getElementById("sceneVisual");

    if (!container) return;

    LMVisuals.clear(container);

    const visualData = visual || {};

    const type = visualData.type || "concept";

    const nodes = Array.isArray(visualData.nodes)
        ? visualData.nodes.filter(Boolean)
        : [];

    const keywords = Array.isArray(visualData.keywords)
        ? visualData.keywords.filter(Boolean)
        : [];

    const wrapper = LMVisuals.createElement(
        "div",
        "lm-visual-wrapper"
    );

    /* Visual scene title */

    const sceneTitle = LMVisuals.createElement(
        "div",
        "lm-visual-topline",
        getVisualTitle(type)
    );

    wrapper.append(sceneTitle);

    /* Render based on visual type */

    switch (type) {

        case "intro":
            LMVisuals.renderConceptCards(
                wrapper,
                nodes.length ? nodes : ["Welcome", "Learn", "Understand"]
            );
            break;

        case "definition":
            LMVisuals.renderDefinition(
                wrapper,
                nodes
            );
            break;

        case "objectives":
            LMVisuals.renderObjectives(
                wrapper,
                nodes
            );
            break;

        case "importance":
        case "concept":
        case "principles":
            LMVisuals.renderConceptCards(
                wrapper,
                nodes
            );
            break;

        case "process":
            LMVisuals.renderProcess(
                wrapper,
                nodes
            );
            break;

        case "example":
            LMVisuals.renderExample(
                wrapper,
                nodes
            );
            break;

        case "summary":
            LMVisuals.renderSummary(
                wrapper,
                nodes
            );
            break;

        case "exam":
            LMVisuals.renderExam(
                wrapper,
                nodes
            );
            break;

        case "challenges":
            LMVisuals.renderChallenges(
                wrapper,
                nodes
            );
            break;

        default:
            LMVisuals.renderGeneric(
                wrapper,
                nodes.length ? nodes : ["Key concept", "Understanding", "Application"]
            );
    }

    /* Add keyword highlights */

    if (keywords.length > 0) {
        LMVisuals.renderKeywords(
            wrapper,
            keywords.slice(0, 8)
        );
    }

    /* Add scene footer */

    const footer = LMVisuals.createElement(
        "div",
        "lm-visual-footer",
        "LECTUREMOTION AI • VISUAL LEARNING"
    );

    wrapper.append(footer);

    container.append(wrapper);
}

/* =========================================================
   VISUAL TITLES
   ========================================================= */

function getVisualTitle(type) {
    const titles = {
        intro: "WELCOME TO YOUR LESSON",
        definition: "CONCEPT EXPLAINED",
        objectives: "LEARNING OBJECTIVES",
        importance: "WHY THIS MATTERS",
        challenges: "CHALLENGES & ANALYSIS",
        principles: "CORE PRINCIPLES",
        example: "PRACTICAL APPLICATION",
        process: "STEP-BY-STEP PROCESS",
        concept: "KEY CONCEPTS",
        summary: "REVISION & RECAP",
        exam: "EXAM PREPARATION"
    };

    return titles[type] || "LEARNING VISUAL";
}

/* =========================================================
   TEACHER AVATAR
   ========================================================= */

function updateTeacher(gender = "female") {
    const avatar = document.getElementById("teacherAvatar");

    if (!avatar) return;

    const teacherEmoji = gender === "male"
        ? "👨‍🏫"
        : "👩‍🏫";

    avatar.textContent = teacherEmoji;
}

/* =========================================================
   VISUAL ENGINE INITIALIZATION
   ========================================================= */

function initializeVisualEngine() {
    console.log("LectureMotion AI Visual Engine initialized.");
}

initializeVisualEngine();
