/**
 * Custom Hook: useTypingAnimation
 * Manages typing animation state and execution
 */

import { useState, useCallback } from "react";

export const useTypingAnimation = (speed = 50) => {
    const [displayedText, setDisplayedText] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const startTyping = useCallback(
        async (text) => {
            setIsTyping(true);
            setDisplayedText("");

            for (let i = 0; i <= text.length; i++) {
                await new Promise((resolve) => {
                    setTimeout(() => {
                        setDisplayedText(text.substring(0, i));
                        resolve();
                    }, speed);
                });
            }

            setIsTyping(false);
        },
        [speed]
    );

    const reset = useCallback(() => {
        setDisplayedText("");
        setIsTyping(false);
    }, []);

    return {
        displayedText,
        isTyping,
        startTyping,
        reset,
    };
};
