/**
 * Sound Effects Module
 * Manages audio playback for terminal interactions
 */

const createAudioContext = () => {
    const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
    return audioContext;
};

// Beep sound - simple tone
export const playBeep = (duration = 100, frequency = 800, volume = 0.3) => {
    try {
        const audioContext = createAudioContext();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = "sine";

        gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(
            0.01,
            audioContext.currentTime + duration / 1000
        );

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration / 1000);
    } catch (error) {
        console.log("Audio not available");
    }
};

// Success sound - ascending tone
export const playSuccess = (volume = 0.2) => {
    try {
        const audioContext = createAudioContext();
        const notes = [523.25, 659.25, 783.99]; // C, E, G
        const duration = 100;

        notes.forEach((frequency, index) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.value = frequency;
            oscillator.type = "sine";

            const startTime =
                audioContext.currentTime + (index * duration) / 1000;
            gainNode.gain.setValueAtTime(volume, startTime);
            gainNode.gain.exponentialRampToValueAtTime(
                0.01,
                startTime + duration / 1000
            );

            oscillator.start(startTime);
            oscillator.stop(startTime + duration / 1000);
        });
    } catch (error) {
        console.log("Audio not available");
    }
};

// Error sound - low frequency buzz
export const playError = (volume = 0.2) => {
    try {
        const audioContext = createAudioContext();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 200;
        oscillator.type = "square";

        gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(
            0.01,
            audioContext.currentTime + 0.3
        );

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (error) {
        console.log("Audio not available");
    }
};

// Keypress sound - brief click
export const playKeypress = (volume = 0.1) => {
    try {
        const audioContext = createAudioContext();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 150;
        oscillator.type = "square";

        gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(
            0.01,
            audioContext.currentTime + 0.05
        );

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.05);
    } catch (error) {
        console.log("Audio not available");
    }
};
