/**
 * Analytics Tracking Utilities
 * Simple event tracking for portfolio interactions
 */

const ANALYTICS_KEY = "portfolio_analytics";

export const initAnalytics = () => {
    const existing = localStorage.getItem(ANALYTICS_KEY);
    if (!existing) {
        localStorage.setItem(
            ANALYTICS_KEY,
            JSON.stringify({
                visitCount: 1,
                commandsExecuted: {},
                firstVisit: new Date().toISOString(),
                lastVisit: new Date().toISOString(),
            })
        );
    } else {
        const data = JSON.parse(existing);
        data.visitCount += 1;
        data.lastVisit = new Date().toISOString();
        localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));
    }
};

export const trackCommand = (command) => {
    try {
        const data = JSON.parse(localStorage.getItem(ANALYTICS_KEY) || "{}");
        data.commandsExecuted[command] =
            (data.commandsExecuted[command] || 0) + 1;
        localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));
    } catch (error) {
        console.log("Analytics tracking failed:", error);
    }
};

export const getAnalytics = () => {
    try {
        return JSON.parse(localStorage.getItem(ANALYTICS_KEY) || "{}");
    } catch (error) {
        return null;
    }
};

export const sendAnalyticsEvent = (eventName, eventData = {}) => {
    // This can be extended to send data to external analytics service
    // For now, logs to console in development
    if (process.env.NODE_ENV === "development") {
        console.log(`[Analytics] ${eventName}:`, eventData);
    }
};
