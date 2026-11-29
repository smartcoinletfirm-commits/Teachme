/* =========================================================
   LECTUREMOTION AI
   FILE 8: lesson-intelligence.js
   NOTE UNDERSTANDING ENGINE
   ========================================================= */

const LMLessonIntelligence = {

    /* -----------------------------------------------------
       1. CLEAN AND PREPARE NOTES
    ----------------------------------------------------- */

    cleanText(text) {
        return String(text || "")
            .replace(/\r/g, "")
            .replace(/[ \t]+/g, " ")
            .replace(/\n{3,}/g, "\n\n")
            .trim();
    },

    getSentences(text) {
        return this.cleanText(text)
            .split(/(?<=[.!?])\s+|\n+/)
            .map(sentence => sentence.trim())
            .filter(sentence => sentence.length > 15);
    },

    /* -----------------------------------------------------
       2. DETECT DEFINITIONS
    ----------------------------------------------------- */

    detectDefinitions(sentences) {
        const patterns = [
            /\b(is defined as|means|refers to|is known as|can be defined as)\b/i,
            /\b(definition of|concept of)\b/i
        ];

        return sentences.filter(sentence =>
            patterns.some(pattern => pattern.test(sentence))
        );
    },

    /* -----------------------------------------------------
       3. DETECT EXAMPLES
    ----------------------------------------------------- */

    detectExamples(sentences) {
        const patterns = [
            /\b(for example|for instance|such as|e\.g\.|example)\b/i,
            /\b(in practice|illustrated by)\b/i
        ];

        return sentences.filter(sentence =>
            patterns.some(pattern => pattern.test(sentence))
        );
    },

    /* -----------------------------------------------------
       4. DETECT PROCESSES AND STEPS
    ----------------------------------------------------- */

    detectProcesses(sentences) {
        const patterns = [
            /\b(first|second|third|finally|next|then|step|stages|process|procedure)\b/i,
            /\b(begin|starts|followed by|ends with)\b/i
        ];

        return sentences.filter(sentence =>
            patterns.some(pattern => pattern.test(sentence))
        );
    },

    /* -----------------------------------------------------
       5. DETECT IMPORTANCE
    ----------------------------------------------------- */

    detectImportance(sentences) {
        const patterns = [
            /\b(importance|important|benefit|advantage|significance|purpose|role)\b/i,
            /\b(essential|necessary|contributes|helps|improves)\b/i
        ];

        return sentences.filter(sentence =>
            patterns.some(pattern => pattern.test(sentence))
        );
    },

    /* -----------------------------------------------------
       6. DETECT CHALLENGES
    ----------------------------------------------------- */

    detectChallenges(sentences) {
        const patterns = [
            /\b(challenge|problem|barrier|limitation|difficulty|obstacle|weakness)\b/i,
            /\b(hinders|prevents|restricts|threatens)\b/i
        ];

        return sentences.filter(sentence =>
            patterns.some(pattern => pattern.test(sentence))
        );
    },

    /* -----------------------------------------------------
       7. DETECT EXAM-RELEVANT SENTENCES
    ----------------------------------------------------- */

    detectExamPoints(sentences) {
        const patterns = [
            /\b(therefore|consequently|in conclusion|key|main|critical)\b/i,
            /\b(should|must|requires|results in|leads to)\b/i,
            /\b(factor|principle|objective|function|characteristic)\b/i
        ];

        return sentences.filter(sentence =>
            patterns.some(pattern => pattern.test(sentence))
        );
    },

    /* -----------------------------------------------------
       8. EXTRACT KEYWORDS
    ----------------------------------------------------- */

    extractKeywords(text, limit = 15) {
        const stopWords = new Set([
            "the", "and", "for", "that", "this", "with",
            "from", "into", "are", "was", "were", "has",
            "have", "had", "not", "but", "can", "will",
            "its", "their", "they", "them", "his", "her",
            "you", "your", "who", "what", "when", "where",
            "why", "how", "which", "while", "than", "then",
            "also", "such", "some", "many", "more", "most",
            "very", "about", "over", "under", "between",
            "within", "through", "because", "these", "those",
            "being", "been", "each", "all", "any", "other",
            "there", "here", "it", "in", "on", "at", "by",
            "to", "of", "as", "is", "an", "a", "or", "if",
            "we", "our", "us", "do", "does", "did", "so"
        ]);

        const words = this.cleanText(text)
            .toLowerCase()
            .match(/\b[a-z][a-z-]{3,}\b/g) || [];

        const frequencies = {};

        words.forEach(word => {
            if (!stopWords.has(word)) {
                frequencies[word] = (frequencies[word] || 0) + 1;
            }
        });

        return Object.entries(frequencies)
            .sort((a, b) => b[1] - a[1])
            .slice(0, limit)
            .map(entry => entry[0]);
    },

    /* -----------------------------------------------------
       9. EXTRACT TOPIC HEADINGS
    ----------------------------------------------------- */

    extractHeadings(text) {
        return this.cleanText(text)
            .split("\n")
            .map(line => line.trim())
            .filter(line => {
                if (line.length < 3 || line.length > 90) {
                    return false;
                }

                return (
                    /^[A-Z0-9][A-Z0-9\s\-:()]+$/.test(line) ||
                    /^(\d+\.|\d+\)|[•●▪])\s+/.test(line)
                );
            })
            .map(line =>
                line.replace(/^(\d+\.|\d+\)|[•●▪])\s*/, "")
            )
            .slice(0, 30);
    },

    /* -----------------------------------------------------
       10. DETECT POSSIBLE TOPICS
    ----------------------------------------------------- */

    extractTopics(text) {
        const paragraphs = this.cleanText(text)
            .split(/\n\s*\n/)
            .map(p => p.trim())
            .filter(p => p.length > 30);

        const topics = [];

        paragraphs.forEach((paragraph, index) => {
            const sentences = this.getSentences(paragraph);

            topics.push({
                id: index + 1,
                title: this.createTopicTitle(paragraph),
                text: paragraph,
            });
        });

        return topics;
    },

    createTopicTitle(paragraph) {
        const clean = paragraph
            .replace(/[^\w\s]/g, "")
            .trim();

        const words = clean.split(/\s+/).slice(0, 7);

        let title = words.join(" ");

        if (title.length > 50) {
            title = title.slice(0, 47) + "...";
        }

        return title || "Important Topic";
    },

    /* -----------------------------------------------------
       11. SIMPLIFY SENTENCES
    ----------------------------------------------------- */

    simplifySentence(sentence) {
        return String(sentence)
            .replace(/\b(utilize)\b/gi, "use")
            .replace(/\b(demonstrate)\b/gi, "show")
            .replace(/\b(commence)\b/gi, "begin")
            .replace(/\b(terminate)\b/gi, "end")
            .replace(/\b(subsequently)\b/gi, "afterwards")
            .replace(/\b(approximately)\b/gi, "about")
            .replace(/\b(individuals)\b/gi, "people")
            .replace(/\b(assistance)\b/gi, "help")
            .replace(/\b(endeavour)\b/gi, "try")
            .replace(/\b(necessitate)\b/gi, "require")
            .replace(/\b(facilitate)\b/gi, "help")
            .replace(/\b(implementation)\b/gi, "putting into practice");
    },

    /* -----------------------------------------------------
       12. BUILD A GLOSSARY
    ----------------------------------------------------- */

    buildGlossary(sentences) {
        const definitions = this.detectDefinitions(sentences);

        return definitions.slice(0, 20).map(sentence => {
            const parts = sentence.split(
                /\b(is defined as|means|refers to|is known as|can be defined as)\b/i
            );

            return {
                term: (parts[0] || "").trim(),
                definition: sentence.trim()
            };
        });
    },

    /* -----------------------------------------------------
       13. CREATE STUDY ANALYSIS
    ----------------------------------------------------- */

    analyzeNotes(text) {
        const clean = this.cleanText(text);

        const sentences = this.getSentences(clean);

        const definitions = this.detectDefinitions(sentences);

        const examples = this.detectExamples(sentences);

        const processes = this.detectProcesses(sentences);

        const importance = this.detectImportance(sentences);

        const challenges = this.detectChallenges(sentences);

        const examPoints = this.detectExamPoints(sentences);

        const keywords = this.extractKeywords(clean);

        const topics = this.extractTopics(clean);

        const headings = this.extractHeadings(clean);

        const glossary = this.buildGlossary(sentences);

        return {
            originalText: clean,
            wordCount: clean
                ? clean.split(/\s+/).length
                : 0,

            sentenceCount: sentences.length,

            topics,
            headings,
            keywords,
            definitions,
            examples,
            processes,
            importance,
            challenges,
            examPoints,
            glossary,

            generatedAt: new Date().toISOString()
        };
    }
};

/* =========================================================
   GLOBAL ACCESS FUNCTIONS
   ========================================================= */

function analyzeLectureNotes(text) {
    return LMLessonIntelligence.analyzeNotes(text);
}

function extractLectureKeywords(text) {
    return LMLessonIntelligence.extractKeywords(text);
}

function extractLectureDefinitions(text) {
    const sentences = LMLessonIntelligence.getSentences(text);

    return LMLessonIntelligence.detectDefinitions(sentences);
}

function extractLectureExamples(text) {
    const sentences = LMLessonIntelligence.getSentences(text);

    return LMLessonIntelligence.detectExamples(sentences);
}

function extractLectureProcesses(text) {
    const sentences = LMLessonIntelligence.getSentences(text);

    return LMLessonIntelligence.detectProcesses(sentences);
}

/* =========================================================
   INITIALIZATION
   ========================================================= */

console.log("LectureMotion AI Intelligence Engine loaded.");

