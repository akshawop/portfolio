/**
 * Typing Animation Utilities
 * Handles smooth character-by-character typing effect
 */

export const simulateTyping = async (text, callback, speed = 50) => {
    for (let i = 0; i <= text.length; i++) {
        await new Promise((resolve) => {
            setTimeout(() => {
                callback(text.substring(0, i));
                resolve();
            }, speed);
        });
    }
};

export const getTypingDelay = (text, speed = 50) => {
    return text.length * speed;
};
