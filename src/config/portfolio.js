/**
 * Centralized Portfolio Configuration
 * All content data is stored here for easy customization
 */

// Personal Info (defined first for use in other properties)
const personalInfo = {
    name: "Abhishek Shaw",
    tagline: "Tech Enthusiast",
    location: "Kolkata, India",
    age: 20,
};

export const portfolioConfig = {
    // Basic Info
    personal: personalInfo,

    // About Section
    about: "A 20yo programmer with intermediate skills and professional goal. I get work done. Passionate about building scalable systems, AI integration, and solving complex problems with clean code.",

    // Skills organized by category
    skills: {
        Languages: ["Java", "Python", "JavaScript", "SQL", "NoSQL"],
        "Frameworks & Tools": ["Express", "React", "LangChain"],
        "Cloud & DevOps": ["AWS", "Docker"],
        "Database & APIs": [
            "PostgreSQL",
            "MongoDB",
            "Redis",
            "WebSockets",
            "RESTful APIs",
        ],
        Other: ["Git", "Linux", "Database Design", "Problem Solving"],
    },

    // Projects
    projects: [
        {
            id: 1,
            name: "Backend For AdviseAI",
            description:
                "AI agents and humanised chatbots with manual and agent controls. Designed complete system architecture, database schema, and system communication to connect AI agents with custom CRM dashboard.",
            highlights: [
                "Designed complete architecture and database schema",
                "Connected AI agents with custom CRM dashboard",
                "Implemented chat/traffic logging to database",
                "Studied WhatsApp & Meta APIs for integration",
                "Optimizing for high traffic and security",
            ],
            tech: ["Express", "WebSockets", "PostgreSQL", "APIs", "Node.js"],
            github: null,
            live: "https://app.adviseai.in",
        },
        {
            id: 2,
            name: "Banking System",
            description:
                "Secure CLI-based banking system with accounts, customers, and branches. Implements hierarchical access control and ATM card emulation using Java serialization.",
            highlights: [
                "Multi-hierarchical system with role-based access",
                "ATM card emulation using Java serialization",
                "Secure account management",
                "Support for multiple storage devices as cards",
            ],
            tech: ["Java", "MySQL", "JDBC", "OOP"],
            github: "https://github.com/akshawop/banking-system",
            live: null,
        },
    ],

    // Experience
    experience: [
        {
            id: 1,
            role: "Full-stack Developer",
            company: "AdviseAI",
            duration: "July 2025 - Present",
            highlights: [
                "Developing and optimizing backend for AI-powered problem solving app",
                "Contributing to human takeover logic differentiating the startup",
                "Learning AI and automation from senior members",
                "Practicing cloud technologies in industry-based approach",
            ],
        },
        {
            id: 2,
            role: "Competitive Programmer",
            company: "Local Competitions",
            duration: "July 2020 - December 2021",
            highlights: [
                "Aced local Java coding competition",
                "Sharpened problem-solving and algorithmic thinking",
            ],
        },
    ],

    // Social Links
    social: {
        github: "https://github.com/akshawop",
        linkedin: "https://linkedin.com/in/akshawop",
        email: "abhishekshaw1507@gmail.com",
        instagram: "https://instagram.com/akshawop",
        resume: null, // Add your resume URL here
    },

    // Theme Configuration
    theme: {
        // Terminal Green Color Scheme
        accentColor: "#00ff55",
        accentGlow: "rgba(0, 255, 85, 0.67)",
        darkBg: "#0a0e27",
        darkText: "#e0e0e0",
        lightBg: "#f5f5f5",
        lightText: "#1a1a1a",
        borderColor: "#333333",
        successColor: "#00ff55",
        errorColor: "#ff3333",
        warningColor: "#ffaa00",
        infoColor: "#00aaff",
    },

    // Feature Flags
    features: {
        autocomplete: true,
        soundEffects: true,
        analytics: true,
        lightMode: true,
        asciiArt: false,
    },

    // Boot Messages
    bootMessages: [
        "Loading portfolio data...",
        "Portfolio loaded successfully!",
        "Welcome.",
    ],

    // Available Commands
    commands: {
        help: {
            description: "Show all available commands",
            usage: "help",
        },
        about: {
            description: "Learn more about me",
            usage: "about",
        },
        skills: {
            description: "View my technical skills",
            usage: "skills",
        },
        projects: {
            description: "View my projects",
            usage: "projects",
        },
        experience: {
            description: "View my work experience",
            usage: "experience",
        },
        socials: {
            description: "Get my social links",
            usage: "social links",
        },
        contact: {
            description: "Contact information",
            usage: "contact",
        },
        resume: {
            description: "Download my resume",
            usage: "resume",
        },
        clear: {
            description: "Clear terminal screen",
            usage: "clear",
        },
        whoami: {
            description: "Display current user information",
            usage: "whoami",
        },
        exit: {
            description: "Switch to GUI mode",
            usage: "exit",
        },
    },
};

export default portfolioConfig;
