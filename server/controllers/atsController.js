const analyzeResumeText = (text) => {
    const content = text.toLowerCase();

    const checks = [{
            name: "Contact Information",
            keywords: ["@", "phone", "mobile"],
            weight: 15
        },
        {
            name: "Professional Summary",
            keywords: ["objective", "summary", "career profile"],
            weight: 10
        },
        {
            name: "Education",
            keywords: ["education", "university", "college", "degree"],
            weight: 15
        },
        {
            name: "Technical Skills",
            keywords: [
                "skills", "javascript", "python", "java",
                "react", "node", "html", "css", "sql",
                "mongodb", "c++"
            ],
            weight: 20
        },
        {
            name: "Projects",
            keywords: ["projects", "project", "developed", "built"],
            weight: 15
        },
        {
            name: "Experience",
            keywords: ["experience", "internship", "work history"],
            weight: 15
        },
        {
            name: "Certifications",
            keywords: ["certification", "certificates", "nptel"],
            weight: 10
        }
    ];

    let score = 0;

    const results = checks.map((check) => {
        const found = check.keywords.some((keyword) =>
            content.includes(keyword)
        );

        if (found) {
            score += check.weight;
        }

        return {
            section: check.name,
            status: found ? "Found" : "Missing",
            weight: check.weight
        };
    });

    const suggestions = results
        .filter((item) => item.status === "Missing")
        .map((item) => `Consider adding a ${item.section} section.`);

    if (text.length < 500) {
        suggestions.push(
            "Your resume contains limited text. Add more relevant details."
        );
    }

    if (text.length > 12000) {
        suggestions.push(
            "Consider keeping your resume concise and focused."
        );
    }

    return {
        score,
        results,
        suggestions,
        wordCount: text.trim().split(/\s+/).filter(Boolean).length
    };
};

module.exports = { analyzeResumeText };