// CLOUD READING - daylight.js
// the sky follows the time of day wherever the clock is set (shownZone in timezone.js)
// morning, day, sunset, night with stars. change the time zone and the sky changes with it
//
// sections:
//   1. the times of day
//   2. working out the light right now
//   3. putting it on the page (sky, hill, clouds)
//   4. stars


// 1. THE TIMES OF DAY
// each one is an hour and how everything looks at that hour, in between it blends
// sky = the 4 colours of the background top to bottom
// tint = colour the clouds get washed with and how much (0 = plain white clouds)
// hill = how bright the grass is, stars = how many show (0 to 1)
// whisper = colour of everyone's readings so they still show up on a dark sky
// (sunrise and sunset are the same every day here, real ones move around but it's fine)

const NIGHT = { sky: ["#060b24", "#0d1a45", "#1b2d63", "#2c3f78"], tint: [40, 55, 110, 0.55], hill: 0.35, stars: 1, whisper: [215, 225, 255] };
const DAY   = { sky: ["#1d6ad6", "#4a92ea", "#8ec0f5", "#c9e2fb"], tint: [255, 255, 255, 0], hill: 1, stars: 0, whisper: [55, 105, 165] };

const TIMES = [
    { hour: 0, ...NIGHT },
    { hour: 5, ...NIGHT },
    // dawn, pink and orange by the hill
    { hour: 6.5, sky: ["#2b3a7a", "#7a6aa8", "#e79a9a", "#f7c89b"], tint: [255, 170, 150, 0.25], hill: 0.65, stars: 0.2, whisper: [90, 70, 130] },
    // morning, a bit paler than midday
    { hour: 8, sky: ["#3a82e0", "#6aa8ef", "#a9d0f7", "#dcecfc"], tint: [255, 255, 255, 0], hill: 0.9, stars: 0, whisper: [55, 105, 165] },
    { hour: 12, ...DAY },
    { hour: 16.5, ...DAY },
    // sunset
    { hour: 18.5, sky: ["#2c4a9a", "#8a6cb0", "#f08a6a", "#ffc77a"], tint: [255, 150, 90, 0.3], hill: 0.7, stars: 0, whisper: [80, 55, 120] },
    // dusk, almost night
    { hour: 20, sky: ["#141f52", "#33357a", "#6b4a8a", "#b06a7a"], tint: [90, 80, 150, 0.45], hill: 0.45, stars: 0.6, whisper: [215, 215, 250] },
    { hour: 21.5, ...NIGHT },
    { hour: 24, ...NIGHT }
];

// how the sky looks right now, clouds.js and whispers.js read this
let LIGHT = DAY;


// 2. WORKING OUT THE LIGHT RIGHT NOW

// the hour where the clock is set, like 18.5 for 6:30 pm
// ?hour=21 in the address pretends it's that hour (for screenshots)
function hourNow() {
    const asked = parseFloat(new URLSearchParams(location.search).get("hour"));
    if (asked >= 0 && asked < 24) return asked;

    const parts = new Intl.DateTimeFormat("en-US", { timeZone: shownZone, hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
    const get = type => Number(parts.find(p => p.type === type).value);
    return get("hour") + get("minute") / 60;
}

// finds the two times of day it's between and blends them
function lightAt(hour) {
    let i = 0;
    while (TIMES[i + 1].hour <= hour) i++;
    const a = TIMES[i], b = TIMES[i + 1];
    const t = (hour - a.hour) / (b.hour - a.hour);
    const mix = (x, y) => x + (y - x) * t;

    return {
        sky: a.sky.map((c, j) => mixColours(c, b.sky[j], t)),
        tint: a.tint.map((v, j) => mix(v, b.tint[j])),
        hill: mix(a.hill, b.hill),
        stars: mix(a.stars, b.stars),
        whisper: a.whisper.map((v, j) => mix(v, b.whisper[j]))
    };
}

// blends two "#rrggbb" colours
function mixColours(c1, c2, t) {
    const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
    const a = rgb(c1), b = rgb(c2);
    return "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(", ") + ")";
}


// 3. PUTTING IT ON THE PAGE
// runs when the page starts, every 30 seconds, and when you pick a new time zone

let lastTint = "";

function updateDaylight() {
    LIGHT = lightAt(hourNow());

    // the sky behind the canvas
    const s = LIGHT.sky;
    document.body.style.background = `linear-gradient(to bottom, ${s[0]} 0%, ${s[1]} 40%, ${s[2]} 75%, ${s[3]} 100%)`;

    // the hill gets darker at night
    document.getElementById("grass").style.filter = `brightness(${LIGHT.hill.toFixed(2)})`;

    // only repaint the clouds when the tint actually changed, it's kinda slow
    const tint = LIGHT.tint.map(v => v.toFixed(2)).join(",");
    if (tint !== lastTint) {
        lastTint = tint;
        tintClouds();
    }
}
setInterval(updateDaylight, 30000);

// each cloud keeps its white picture, and gets a tinted copy that actually gets drawn
function tintClouds() {
    const [r, g, b, amount] = LIGHT.tint;
    for (const cloud of clouds) {
        if (cloud.shown && cloud.shown !== cloud.picture) cloud.shown.remove(); // throw out the old one

        if (amount < 0.01) {
            cloud.shown = cloud.picture; // daytime, just white
            continue;
        }
        const copy = createGraphics(cloud.picture.width, cloud.picture.height);
        copy.image(cloud.picture, 0, 0);
        // source-atop = only colour where the cloud already is, not the empty space around it
        copy.drawingContext.globalCompositeOperation = "source-atop";
        copy.noStroke();
        copy.fill(r, g, b, amount * 255);
        copy.rect(0, 0, copy.width, copy.height);
        cloud.shown = copy;
    }
}


// 4. STARS
// same stars for everyone that day, they fade in at night and twinkle a bit

let stars = [];

function makeStars() {
    const rand = seededRandom(DAY_SEED + 404);
    stars = [];
    for (let i = 0; i < 160; i++) {
        stars.push({ x: rand(), y: rand() * 0.8, size: 1 + rand() * 2, phase: rand() * TWO_PI });
    }
}

function drawStars(seconds) {
    if (LIGHT.stars < 0.01) return;
    push();
    noStroke();
    for (const st of stars) {
        const twinkle = 0.6 + 0.4 * sin(seconds * 1.5 + st.phase);
        fill(255, 255, 240, 230 * LIGHT.stars * twinkle);
        circle(st.x * width, st.y * height, st.size);
    }
    pop();
}
