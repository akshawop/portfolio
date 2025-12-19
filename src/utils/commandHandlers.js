/**
 * Command Handlers
 * Processes and executes all terminal commands
 */

import portfolioConfig from "../config/portfolio";

export const handleCommand = (command, args = []) => {
    const cmd = command.toLowerCase();

    switch (cmd) {
        case "help":
            return getHelpText();
        case "about":
            return getAboutText();
        case "skills":
            return getSkillsText();
        case "projects":
            return getProjectsText(args);
        case "experience":
            return getExperienceText();
        case "socials":
            return getSocialsText();
        case "contact":
            return getContactsText();
        case "resume":
            return getResumeText();
        case "whoami":
            return getWhoamiText();
        case "exit":
            return { type: "gui" };
        case "clear":
            return null; // Clear is handled separately
        default:
            return {
                type: "error",
                text: `Command not found: ${command}. Type 'help' for available commands.`,
            };
    }
};

const getHelpText = () => {
    const commands = portfolioConfig.commands;
    let text = "Available commands:\n\n";

    Object.entries(commands).forEach(([cmd, info]) => {
        text += `  ${cmd.padEnd(12)} - ${info.description}\n`;
    });

    return {
        type: "success",
        text,
    };
};

const getAboutText = () => {
    const { personal, about } = portfolioConfig;
    let text = `Hi! I'm ${personal.name}, a ${personal.tagline} from ${personal.location}.\n\n`;
    text += about;
    return {
        type: "success",
        text,
    };
};

const getSkillsText = () => {
    const { skills } = portfolioConfig;

    const sections = Object.entries(skills).map(([category, skillList]) => ({
        category,
        items: skillList,
    }));

    return {
        type: "skills",
        sections,
    };
};

const getProjectsText = (args) => {
    const { projects } = portfolioConfig;

    if (args.length > 0 && args[0] === "list") {
        let text = "Projects:\n\n";
        projects.forEach((project) => {
            text += `  ${project.id}. ${project.name}\n`;
        });
        text += '\nType "projects <id>" to see details';
        return { type: "success", text };
    }

    if (args.length > 0) {
        const projectId = parseInt(args[0]);
        const project = projects.find((p) => p.id === projectId);

        if (!project) {
            return {
                type: "error",
                text: `Project ${projectId} not found. Type 'projects list' to see all projects.`,
            };
        }

        let text = `${project.name}\n`;
        text += `Tech: ${project.tech.join(", ")}\n\n`;
        text += `${project.description}\n\n`;
        text += `Highlights:\n`;
        project.highlights.forEach((h) => {
            text += `  – ${h}\n`;
        });
        if (project.github) {
            text += `\nView on GitHub --> ${project.github}`;
        }
        if (project.live) {
            text += `\nLive Demo: ${project.live}`;
        }

        if (project.live) {
            return {
                type: "success",
                text,
                links: [{ label: project.live, href: project.live }],
            };
        }
        if (project.github) {
            return {
                type: "success",
                text,
                links: [{ label: project.github, href: project.github }],
            };
        }
        return {
            type: "success",
            text,
        };
    }

    let text = "Projects\n";
    text += "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";

    projects.forEach((project) => {
        text += `${project.name}\n`;
        text += `Tech: ${project.tech.join(", ")}\n`;
        text += `${project.description}\n`;
        text += `\n`;
    });

    text += `Type 'projects <id>' for more details`;

    return {
        type: "success",
        text,
    };
};

const getExperienceText = () => {
    const { experience } = portfolioConfig;
    let text = "Experience\n";
    text += "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";

    experience.forEach((exp, idx) => {
        text += `${exp.role} @ ${exp.company} (${exp.duration})\n`;
        exp.highlights.forEach((h) => {
            text += `  – ${h}\n`;
        });
        if (idx < experience.length - 1) {
            text += "\n";
        }
    });

    return {
        type: "success",
        text,
    };
};

const getSocialsText = () => {
    const { social, personal } = portfolioConfig;
    let text = `Let's connect!\n\n`;
    text += `GitHub      ${social.github}\n`;
    text += `LinkedIn    ${social.linkedin}\n`;
    text += `Instagram   ${social.instagram}\n`;

    if (social.resume) {
        text += `📄 Resume      ${social.resume}\n`;
    }
    return {
        type: "success",
        text,
        links: [
            { label: social.github, href: social.github },
            { label: social.linkedin, href: social.linkedin },
            { label: social.instagram, href: social.instagram },
            ...(social.resume
                ? [{ label: social.resume, href: social.resume }]
                : []),
        ],
    };
};

const getContactsText = () => {
    const { social, personal } = portfolioConfig;
    let text = `Reach me at:\n\n`;
    text += `Email       ${social.email}\n`;

    if (social.resume) {
        text += `📄 Resume      ${social.resume}\n`;
    }
    return {
        type: "success",
        text,
        links: [
            { label: social.email, href: `mailto:${social.email}` },
            ...(social.resume
                ? [{ label: social.resume, href: social.resume }]
                : []),
        ],
    };
};

const getResumeText = () => {
    const { social } = portfolioConfig;

    if (social.resume) {
        return {
            type: "success",
            text: `Resume: ${social.resume}\n\nOpening in new tab...`,
        };
    }

    return {
        type: "error",
        text: "Resume not configured. Contact me at " + social.email,
    };
};

const getWhoamiText = () => {
    const { personal } = portfolioConfig;
    let text = `Name: ${personal.name}\n`;
    // text += `Hostname: portfolio\n`;
    text += `Location: ${personal.location}\n`;
    text += `Age: ${personal.age}\n`;
    text += `Status: Online and ready to code!`;

    return {
        type: "success",
        text,
    };
};
