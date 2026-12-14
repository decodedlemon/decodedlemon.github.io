const filters = document.querySelector('.filters');
const projects = document.querySelectorAll('.project');
const more = document.querySelector('.more');
const results = document.getElementById('results');

function filterProjects(filter) {
    let count = 0;
    for (const project of projects) {
        const matches = filter === 'featured'
            ? project.hasAttribute('data-featured')
            : filter === 'all' || project.dataset.kind.split(' ').includes(filter);
        project.hidden = !matches;
        if (matches) count++;
    }
    for (const button of filters.children) {
        button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    }
    results.textContent = count + ' projects shown';
    more.hidden = filter !== 'featured';
}

filters.hidden = false;
filterProjects(location.hash === '#all-projects' ? 'all' : 'featured');
filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) filterProjects(button.dataset.filter);
});
more.addEventListener('click', () => {
    const next = document.querySelector('.project[hidden]');
    filterProjects('all');
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'start' });
});
window.addEventListener('hashchange', () => {
    if (location.hash === '#all-projects') filterProjects('all');
});

const clock = document.getElementById('clock');
const localTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Johannesburg', hour: '2-digit', minute: '2-digit'
});
function updateClock() {
    clock.textContent = localTime.format(new Date()) + ' SAST';
}
updateClock();
setInterval(updateClock, 10000);

// Place the larger glints by hand so they stay out of the headline.
const sky = document.querySelector('.sky');
function light(x, y, kind) {
    const dot = document.createElement('i');
    dot.className = kind;
    if (kind === 'glint') dot.innerHTML = '<svg viewBox="0 0 11 11"><use href="#spark"/></svg>';
    dot.style.left = x + '%';
    dot.style.top = y + '%';
    dot.style.animationDelay = -Math.random() * 10 + 's';
    sky.append(dot);
}
for (const [x, y] of [[4, 20], [26, 16], [44, 23], [55, 33], [59, 16], [82, 11]]) {
    light(x, y, 'glint');
}
for (let i = 0; i < 38; i++) {
    const x = Math.random() * 75;
    light(x, 11 + Math.random() * (x < 42 ? 11 : 25), 'star');
}
for (let i = 0; i < 14; i++) {
    light(48 + Math.random() * 51, 64 + Math.random() * 31, 'fly');
}

// A quiet, user-initiated loop of broken chords and a high answering melody.
const sound = document.getElementById('sound');
const bars = [
    [50, 57, 64, 66, 69, 76], [45, 52, 61, 64, 69, 73],
    [47, 54, 62, 66, 69, 78], [43, 50, 59, 62, 66, 74],
    [50, 57, 61, 66, 69, 73], [45, 52, 59, 64, 69, 71],
    [43, 50, 59, 62, 66, 69], [45, 52, 59, 62, 64, 76]
];
let audio;
let timer;

function playBar(index) {
    const notes = bars[index];
    const start = audio.currentTime;
    for (const [key, beat] of [[0, 0], [1, 1], [2, 2], [3, 3], [5, 3.5], [4, 5], [3, 6]]) {
        const tone = audio.createOscillator();
        const volume = audio.createGain();
        const at = start + beat * .4;
        tone.type = key === 5 ? 'triangle' : 'sine';
        tone.frequency.value = 440 * 2 ** ((notes[key] - 69) / 12);
        volume.gain.setValueAtTime(0, at);
        volume.gain.linearRampToValueAtTime(key === 5 ? .026 : .06, at + .045);
        volume.gain.exponentialRampToValueAtTime(.0001, at + (key === 0 ? 4 : 2.7));
        tone.connect(volume).connect(audio.destination);
        tone.start(at);
        tone.stop(at + 4);
    }
    timer = setTimeout(() => playBar((index + 1) % bars.length), 3200);
}

function stopSound() {
    clearTimeout(timer);
    audio?.close();
    audio = null;
    sound.setAttribute('aria-pressed', 'false');
    sound.lastElementChild.textContent = 'Sound off';
}

if (window.AudioContext) {
    sound.hidden = false;
    sound.addEventListener('click', () => {
        if (audio) return stopSound();
        audio = new AudioContext();
        audio.resume().catch(stopSound);
        playBar(0);
        sound.setAttribute('aria-pressed', 'true');
        sound.lastElementChild.textContent = 'Sound on';
    });
    window.addEventListener('pagehide', stopSound);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && audio) stopSound();
    });
}
