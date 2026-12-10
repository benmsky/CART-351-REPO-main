// CLOUD READING - handmade.js
// skies I shaped myself instead of letting the code make random ones
// the idea is that one day every sky gets made by a person, this is a preview of that
//
// each cloud is a list of puffs: [x, y, size]. negative y is up
// clouds.js centres them and scales them to fit, so the numbers just have to look right next to each other


const HANDMADE_SKIES = {
    "2026-12-10": [
        // a bunny sitting, ears up
        [[0, 20, 50], [-35, 30, 38], [35, 35, 32], [-80, 30, 16], [55, -30, 32], [75, -20, 20],
         [42, -68, 12], [37, -94, 11], [33, -120, 10], [30, -144, 8],
         [66, -68, 12], [73, -94, 11], [79, -120, 10], [83, -144, 8]],

        // a whale with a spout
        [[-80, 0, 40], [-30, -5, 50], [30, 0, 45], [80, 10, 32], [115, 18, 20],
         [138, 5, 15], [150, -15, 15], [165, -30, 12], [140, 25, 12],
         [-50, -62, 7], [-50, -80, 9], [-64, -96, 10], [-36, -96, 10]],

        // a dog standing with its tail up
        [[-20, 0, 40], [25, 0, 40], [55, -5, 32], [85, -45, 30], [115, -38, 18], [78, -75, 13],
         [-45, 45, 13], [-45, 65, 12], [45, 45, 13], [45, 65, 12],
         [-65, -20, 12], [-80, -38, 10], [-88, -55, 8]],

        // a snail, big shell and a long body
        [[0, -5, 48], [-60, 40, 18], [-20, 42, 20], [25, 42, 20], [65, 38, 18], [90, 25, 18],
         [100, -2, 6], [104, -16, 6], [106, -28, 6]],

        // an elephant with its trunk down
        [[10, 0, 50], [50, 0, 45], [-45, -20, 38], [-20, -15, 30],
         [-75, 0, 15], [-85, 25, 13], [-85, 50, 11], [-78, 70, 10],
         [-5, 50, 16], [-5, 72, 15], [60, 50, 16], [60, 72, 15], [100, 0, 7]],

        // a duck floating
        [[-20, 15, 38], [25, 18, 38], [-60, 5, 22], [-80, -12, 13], [48, -15, 14], [52, -35, 14],
         [55, -60, 24], [82, -58, 12], [95, -56, 8]],

        // a heart
        [[-32, -20, 34], [32, -20, 34], [0, -5, 30], [-25, 10, 28], [25, 10, 28], [0, 25, 26],
         [-12, 42, 18], [12, 42, 18], [0, 58, 12], [0, 70, 7]]
    ]
};

// the sky for today if I made one, otherwise null and it's random like normal
const HANDMADE = HANDMADE_SKIES[SKY_DAY] || null;

// tell people on the intro window that this one's different
if (HANDMADE) {
    const note = document.getElementById("handmade-note");
    note.hidden = false;
}
