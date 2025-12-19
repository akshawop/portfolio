/**
 * Terminal Link Component
 * Renders clickable links in terminal output
 */

import React from "react";

const TerminalLink = ({ href, label }) => {
    if (!href) return <span>{label}</span>;

    const handleClick = (e) => {
        e.preventDefault();
        if (href.startsWith("mailto:")) {
            window.location.href = href;
        } else {
            window.open(href, "_blank", "noopener,noreferrer");
        }
    };

    return (
        <a
            href={href}
            onClick={handleClick}
            style={{
                color: "#00ff55",
                textDecoration: "underline",
                cursor: "pointer",
                transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) =>
                (e.target.style.textShadow = "0 0 8px rgba(0, 255, 85, 0.5)")
            }
            onMouseLeave={(e) => (e.target.style.textShadow = "none")}
        >
            {label}
        </a>
    );
};

export default TerminalLink;
