document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('#agreeButton');
    if (!btn) return;
    // Attempt to load an external audio file (oh-yeah.mp3). If available,
    // play it on click; otherwise fall back to the generated click sound.
    let externalAvailable = false;
    const externalAudio = new Audio('oh-yeah.mp3');
    externalAudio.preload = 'auto';
    externalAudio.addEventListener('canplaythrough', () => { externalAvailable = true; }, { once: true });
    externalAudio.addEventListener('error', () => { externalAvailable = false; }, { once: true });

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const audioContext = new AudioCtx();

    function playClick() {
        const now = audioContext.currentTime;
        const o = audioContext.createOscillator();
        const g = audioContext.createGain();
        o.type = 'square';
        o.frequency.setValueAtTime(1000, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.2, now + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
        o.connect(g);
        g.connect(audioContext.destination);
        o.start(now);
        o.stop(now + 0.15);
    }

    btn.addEventListener('click', () => {
        if (externalAvailable) {
            externalAudio.currentTime = 0;
            externalAudio.play().catch(() => {
                if (audioContext.state === 'suspended') audioContext.resume();
                playClick();
            });
            return;
        }

        if (audioContext.state === 'suspended') audioContext.resume();
        playClick();
    });
});