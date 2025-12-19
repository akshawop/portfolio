/**
 * Command Parser Utilities
 * Parses user input and returns formatted command data
 */

export const parseCommand = (input) => {
    const trimmed = input.trim().toLowerCase();
    const parts = trimmed.split(/\s+/);
    const command = parts[0];
    const args = parts.slice(1);

    return {
        raw: input,
        command,
        args,
        fullInput: trimmed,
    };
};

export const getAvailableCommands = () => {
    return [
        "help",
        "about",
        "skills",
        "projects",
        "experience",
        "socials",
        "contact",
        "resume",
        "clear",
        "whoami",
    ];
};

export const autocompleteCommand = (input) => {
    const commands = getAvailableCommands();
    const lowerInput = input.toLowerCase();

    const matches = commands.filter((cmd) => cmd.startsWith(lowerInput));

    if (matches.length === 1) {
        return matches[0];
    }

    return matches;
};
