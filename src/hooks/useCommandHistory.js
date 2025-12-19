/**
 * Custom Hook: useCommandHistory
 * Manages command input history and navigation
 */

import { useState, useCallback } from "react";

export const useCommandHistory = () => {
    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);

    const addCommand = useCallback((command) => {
        setHistory((prev) => [...prev, command]);
        setHistoryIndex(-1);
    }, []);

    const getPreviousCommand = useCallback(() => {
        if (history.length === 0) return "";
        const newIndex = historyIndex + 1;
        if (newIndex >= history.length) return history[history.length - 1];
        setHistoryIndex(newIndex);
        return history[history.length - 1 - newIndex];
    }, [history, historyIndex]);

    const getNextCommand = useCallback(() => {
        if (historyIndex <= 0) {
            setHistoryIndex(-1);
            return "";
        }
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        return history[history.length - 1 - newIndex];
    }, [history, historyIndex]);

    const clearHistory = useCallback(() => {
        setHistory([]);
        setHistoryIndex(-1);
    }, []);

    return {
        history,
        addCommand,
        getPreviousCommand,
        getNextCommand,
        clearHistory,
    };
};
