/**
 * Terminal Component
 * Clean, professional terminal interface with lucide icons
 */

import React, { useState, useEffect, useRef } from "react";
import styles from "../styles/Terminal.module.css";
import portfolioConfig from "../config/portfolio";
import { handleCommand } from "../utils/commandHandlers";
import { parseCommand, autocompleteCommand } from "../utils/commandParser";
import { useCommandHistory } from "../hooks/useCommandHistory";
import { playKeypress, playSuccess, playError } from "../utils/soundEffects";
import { trackCommand, initAnalytics } from "../utils/analytics";
import {
    Github,
    Linkedin,
    Instagram,
    Mail,
    FileText,
    Sun,
    Moon,
    Terminal as TerminalIcon,
    Grid3X3,
} from "lucide-react";

const Terminal = () => {
    const [lines, setLines] = useState([]);
    const [input, setInput] = useState("");
    const [isBooted, setIsBooted] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [suggestion, setSuggestion] = useState("");
    const [time, setTime] = useState(new Date());
    const [weather, setWeather] = useState(null);
    const [guiMode, setGuiMode] = useState(false);
    const [activeTab, setActiveTab] = useState("terminal");
    const canvasRef = useRef(null);
    const contentRef = useRef(null);
    const inputRef = useRef(null);
    const { history, addCommand, getPreviousCommand, getNextCommand } =
        useCommandHistory();

    // Initialize
    useEffect(() => {
        initAnalytics();
        performBootSequence();
        getWeather();
        setupCanvas();
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Scroll to bottom
    useEffect(() => {
        if (contentRef.current) {
            contentRef.current.scrollTop = contentRef.current.scrollHeight;
        }
    }, [lines]);

    // Focus input
    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, [isBooted]);

    // Reset activeTab when entering GUI mode
    useEffect(() => {
        if (guiMode) {
            setActiveTab("about");
        }
    }, [guiMode]);

    // Canvas animation
    const setupCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        const width = (canvas.width = window.innerWidth);
        const height = (canvas.height = window.innerHeight);

        const nodes = [];
        for (let i = 0; i < 30; i++) {
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
            });
        }

        const draw = () => {
            ctx.fillStyle = isDarkMode ? "#282828" : "#d2d2d2";
            ctx.fillRect(0, 0, width, height);

            // Update and draw nodes
            nodes.forEach((node) => {
                node.x += node.vx;
                node.y += node.vy;

                if (node.x < 0 || node.x > width) node.vx *= -1;
                if (node.y < 0 || node.y > height) node.vy *= -1;

                ctx.fillStyle = isDarkMode ? "#665c54" : "#a89984";
                ctx.beginPath();
                ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
                ctx.fill();
            });

            // Draw connections
            ctx.strokeStyle = isDarkMode ? "#3c3836" : "#bdae93";
            ctx.lineWidth = 0.5;
            ctx.globalAlpha = 0.15;

            nodes.forEach((node, i) => {
                nodes.slice(i + 1).forEach((other) => {
                    const dx = node.x - other.x;
                    const dy = node.y - other.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 200) {
                        ctx.beginPath();
                        ctx.moveTo(node.x, node.y);
                        ctx.lineTo(other.x, other.y);
                        ctx.stroke();
                    }
                });
            });

            ctx.globalAlpha = 1;
            requestAnimationFrame(draw);
        };

        draw();

        window.addEventListener("resize", () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    };

    const getWeather = async () => {
        try {
            const response = await fetch("https://ip-api.com/json/");
            const data = await response.json();
            const { lat, lon } = data;

            const weatherResponse = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m&temperature_unit=fahrenheit`
            );
            const weatherData = await weatherResponse.json();
            setWeather(Math.round(weatherData.current.temperature_2m));
        } catch (error) {
            console.log("Weather unavailable");
        }
    };

    const performBootSequence = async () => {
        const bootMessages = portfolioConfig.bootMessages;
        const newLines = [];

        for (const message of bootMessages) {
            newLines.push({
                id: Date.now() + Math.random(),
                type: "boot",
                text: message,
            });
            await new Promise((resolve) => setTimeout(resolve, 300));
            setLines([...newLines]);
        }

        await new Promise((resolve) => setTimeout(resolve, 500));
        newLines.push({
            id: Date.now() + Math.random(),
            type: "info",
            text: "Type 'help' to see available commands",
        });

        setLines(newLines);
        setIsBooted(true);
    };

    const handleInputChange = (e) => {
        const value = e.target.value;
        const previousValue = input;
        setInput(value);

        // Play keypress sound only for printable character additions
        if (
            portfolioConfig.features.soundEffects &&
            value.length > previousValue.length
        ) {
            playKeypress();
        }

        // Autocomplete suggestion
        if (value.length > 0 && portfolioConfig.features.autocomplete) {
            const matches = autocompleteCommand(value.toLowerCase());
            if (matches.length === 1) {
                setSuggestion(matches[0]);
            } else {
                setSuggestion("");
            }
        } else {
            setSuggestion("");
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            executeCommand();
        } else if (e.key === "Tab") {
            e.preventDefault();
            if (suggestion) {
                setInput(suggestion);
                setSuggestion("");
            }
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            const prevCmd = getPreviousCommand();
            setInput(prevCmd);
            setSuggestion("");
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            const nextCmd = getNextCommand();
            setInput(nextCmd);
            setSuggestion("");
        } else if (e.key === "c" && e.ctrlKey) {
            e.preventDefault();
            setInput("");
            setSuggestion("");
        }
    };

    const executeCommand = () => {
        if (!input.trim()) {
            return;
        }

        const { command, args, fullInput } = parseCommand(input);
        addCommand(input);

        if (portfolioConfig.features.analytics) {
            trackCommand(command);
        }

        const newLine = {
            id: Date.now(),
            type: "command",
            prompt: `hashop@linux`,
            text: fullInput,
        };

        if (command === "clear") {
            setLines([]);
            setInput("");
            setSuggestion("");
            if (portfolioConfig.features.soundEffects) {
                playSuccess();
            }
            return;
        }

        const result = handleCommand(command, args);
        setLines((prev) => [...prev, newLine]);

        if (result) {
            if (result.type === "gui") {
                setGuiMode(true);
                setInput("");
                setSuggestion("");
                return;
            }

            const outputLine = {
                id: Date.now() + 1,
                type: result.type || "output",
                text: result.text,
                ...(result.sections && { sections: result.sections }),
                ...(result.links && { links: result.links }),
            };

            setLines((prev) => [...prev, outputLine]);

            if (portfolioConfig.features.soundEffects) {
                if (result.type === "error") {
                    playError();
                } else {
                    playSuccess();
                }
            }
        }

        setInput("");
        setSuggestion("");
    };

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };

    const handleContentClick = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString("en-US", { hour12: true });
    };

    if (guiMode) {
        return (
            <div
                className={`${styles.terminalContainer} ${
                    !isDarkMode ? styles.lightMode : ""
                }`}
            >
                <canvas ref={canvasRef} className={styles.canvas}></canvas>
                <div className={styles.scanlines}></div>
                <div className={styles.guiWrapper}>
                    <div className={styles.guiHeader}>
                        <div className={styles.headerLeft}>
                            <h1>{portfolioConfig.personal.name}</h1>
                            <p>{portfolioConfig.personal.tagline}</p>
                        </div>
                        <div className={styles.statusRight}>
                            <button
                                className={styles.guiToggle}
                                onClick={() => setGuiMode(false)}
                                title="Back to Terminal"
                            >
                                <TerminalIcon size={16} />
                            </button>
                            <button
                                className={styles.themeToggle}
                                onClick={toggleTheme}
                                title={isDarkMode ? "Light Mode" : "Dark Mode"}
                            >
                                {isDarkMode ? (
                                    <Sun size={20} />
                                ) : (
                                    <Moon size={20} />
                                )}
                            </button>
                        </div>
                    </div>
                    <div className={styles.tabs}>
                        {["About", "Skills", "Projects", "Experience"].map(
                            (tab) => (
                                <button
                                    key={tab}
                                    className={`${styles.tab} ${
                                        activeTab === tab.toLowerCase()
                                            ? styles.active
                                            : ""
                                    }`}
                                    onClick={() => {
                                        setActiveTab(tab.toLowerCase());
                                    }}
                                >
                                    {tab}
                                </button>
                            )
                        )}
                    </div>
                    <div className={styles.guiContent}>
                        {activeTab === "about" && (
                            <>
                                <h2>About</h2>
                                <p>{portfolioConfig.about}</p>
                            </>
                        )}
                        {activeTab === "skills" && (
                            <>
                                <h2>Technical Skills</h2>
                                {Object.entries(portfolioConfig.skills).map(
                                    ([category, skillList]) => (
                                        <div key={category}>
                                            <h3>{category}</h3>
                                            <ul>
                                                {skillList.map((skill) => (
                                                    <li key={skill}>{skill}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )
                                )}
                            </>
                        )}
                        {activeTab === "projects" && (
                            <>
                                <h2>Projects</h2>
                                {portfolioConfig.projects.map((project) => (
                                    <div key={project.id}>
                                        <h3>{project.name}</h3>
                                        <p>{project.description}</p>
                                        <p>
                                            <strong>Tech:</strong>{" "}
                                            {project.tech.join(", ")}
                                        </p>
                                    </div>
                                ))}
                            </>
                        )}
                        {activeTab === "experience" && (
                            <>
                                <h2>Work Experience</h2>
                                {portfolioConfig.experience.map((exp) => (
                                    <div key={exp.id}>
                                        <h3>{exp.role}</h3>
                                        <p>
                                            <strong>{exp.company}</strong> •{" "}
                                            {exp.duration}
                                        </p>
                                        <p>{exp.description}</p>
                                    </div>
                                ))}
                            </>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    if (!isBooted) {
        return (
            <div
                className={`${styles.terminalContainer} ${
                    !isDarkMode ? styles.lightMode : ""
                }`}
            >
                <canvas ref={canvasRef} className={styles.canvas}></canvas>
                <div className={styles.scanlines}></div>
                <div className={styles.terminalContent}>
                    <div className={styles.bootMessage}>
                        Initializing terminal...
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`${styles.terminalContainer} ${
                !isDarkMode ? styles.lightMode : ""
            }`}
        >
            <canvas ref={canvasRef} className={styles.canvas}></canvas>
            <div className={styles.scanlines}></div>

            <div className={styles.terminal}>
                <div className={styles.statusBar}>
                    <div className={styles.statusLeft}>
                        <span>{formatTime(time)}</span>
                        {weather && <span> | {weather}°F</span>}
                    </div>
                    <div className={styles.statusRight}>
                        <button
                            className={styles.themeToggle}
                            onClick={toggleTheme}
                            title={isDarkMode ? "Light Mode" : "Dark Mode"}
                        >
                            {isDarkMode ? (
                                <Sun size={16} />
                            ) : (
                                <Moon size={16} />
                            )}
                        </button>
                        <a
                            href={`mailto:${portfolioConfig.social.email}`}
                            title="Email"
                        >
                            <Mail size={16} />
                        </a>
                        <a
                            href={portfolioConfig.social.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            title="LinkedIn"
                        >
                            <Linkedin size={16} />
                        </a>
                        <a
                            href={portfolioConfig.social.github}
                            target="_blank"
                            rel="noreferrer"
                            title="GitHub"
                        >
                            <Github size={16} />
                        </a>
                        <a
                            href={portfolioConfig.social.instagram}
                            target="_blank"
                            rel="noreferrer"
                            title="Instagram"
                        >
                            <Instagram size={16} />
                        </a>
                        {portfolioConfig.social.resume && (
                            <a
                                href={portfolioConfig.social.resume}
                                target="_blank"
                                rel="noreferrer"
                                title="Resume"
                            >
                                <FileText size={16} />
                            </a>
                        )}
                        <button
                            className={styles.guiToggle}
                            onClick={() => setGuiMode(true)}
                            title="GUI Mode"
                        >
                            <Grid3X3 size={16} />
                        </button>
                    </div>
                </div>

                <div
                    className={styles.terminalContent}
                    ref={contentRef}
                    onClick={handleContentClick}
                >
                    {lines.map((line) => {
                        const renderText = (text, links) => {
                            if (!links || links.length === 0) {
                                return text;
                            }

                            let rendered = text;
                            links.forEach((link) => {
                                rendered = rendered.replace(
                                    link.label,
                                    `[LINK:${link.href}::${link.label}]`
                                );
                            });

                            return rendered
                                .split(/(\[LINK:[^\]]+\])/g)
                                .map((part, idx) => {
                                    if (part.startsWith("[LINK:")) {
                                        const match = part.match(
                                            /\[LINK:(.+?)::(.+?)\]/
                                        );
                                        if (!match) return part;
                                        const [, href, label] = match;
                                        return (
                                            <a
                                                key={idx}
                                                href={href}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    if (
                                                        href.startsWith(
                                                            "mailto:"
                                                        )
                                                    ) {
                                                        window.location.href =
                                                            href;
                                                    } else {
                                                        window.open(
                                                            href,
                                                            "_blank"
                                                        );
                                                    }
                                                }}
                                                style={{
                                                    color: "#00ff55",
                                                    textDecoration: "underline",
                                                    cursor: "pointer",
                                                }}
                                            >
                                                {label}
                                            </a>
                                        );
                                    }
                                    return part;
                                });
                        };

                        return (
                            <div key={line.id} className={styles.terminalLine}>
                                {line.type === "command" && (
                                    <>
                                        <span className={styles.prompt}>
                                            {line.prompt} ~ $
                                        </span>
                                        <span className={styles.commandText}>
                                            {line.text}
                                        </span>
                                    </>
                                )}
                                {line.type === "output" && (
                                    <span className={styles.outputText}>
                                        {renderText(line.text, line.links)}
                                    </span>
                                )}
                                {line.type === "error" && (
                                    <span className={styles.errorText}>
                                        {line.text}
                                    </span>
                                )}
                                {line.type === "boot" && (
                                    <span className={styles.bootMessage}>
                                        {line.text}
                                    </span>
                                )}
                                {line.type === "info" && (
                                    <span className={styles.outputText}>
                                        {line.text}
                                    </span>
                                )}
                                {line.type === "success" && (
                                    <span className={styles.outputText}>
                                        {renderText(line.text, line.links)}
                                    </span>
                                )}
                                {line.type === "skills" && line.sections && (
                                    <div>
                                        <div className={styles.outputText}>
                                            Skills
                                        </div>
                                        <div className={styles.skillsContainer}>
                                            {line.sections.map(
                                                (section, idx) => (
                                                    <div
                                                        key={idx}
                                                        className={
                                                            styles.skillSection
                                                        }
                                                    >
                                                        <div
                                                            className={
                                                                styles.categoryTitle
                                                            }
                                                        >
                                                            {section.category}
                                                        </div>
                                                        <div
                                                            className={
                                                                styles.skillsGrid
                                                            }
                                                        >
                                                            {section.items.map(
                                                                (
                                                                    skill,
                                                                    sidx
                                                                ) => (
                                                                    <div
                                                                        key={
                                                                            sidx
                                                                        }
                                                                        className={
                                                                            styles.skillBadge
                                                                        }
                                                                    >
                                                                        {skill}
                                                                    </div>
                                                                )
                                                            )}
                                                        </div>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className={styles.inputLine}>
                    <span className={styles.prompt}>hashop@linux ~ $</span>
                    <input
                        ref={inputRef}
                        type="text"
                        className={styles.inputField}
                        value={input}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        placeholder="Type 'help' to begin"
                        autoComplete="off"
                    />
                    {suggestion && (
                        <div className={styles.suggestion}>{suggestion}</div>
                    )}
                </div>

                <div className={styles.footer}>
                    © 2025 {portfolioConfig.personal.name}
                </div>
            </div>
        </div>
    );
};

export default Terminal;
