// CLOUD READING - archive.js
// the old skies window (every sky so far) and the search window (every reading ever)
//
// sections:
//   1. setup + opening and closing the windows
//   2. old skies (fetch GET /api/skies)
//   3. search (fetch GET /api/search)
//   4. helpers


// 1. SETUP + OPENING AND CLOSING THE WINDOWS

const archiveWindow = document.getElementById("archive");
const searchWindow = document.getElementById("search");
const searchInput = document.getElementById("search-input");

// only one of them open at a time, they sit in the same spot
function openSideWindow(win) {
    archiveWindow.classList.remove("open");
    searchWindow.classList.remove("open");
    closeReading(); // reading.js
    win.classList.add("open");
}

function closeSideWindows() {
    archiveWindow.classList.remove("open");
    searchWindow.classList.remove("open");
}

// clicking the icon again closes it
document.getElementById("archive-icon").addEventListener("click", function () {
    if (archiveWindow.classList.contains("open")) return closeSideWindows();
    openSideWindow(archiveWindow);
    loadSkies();
});

document.getElementById("search-icon").addEventListener("click", function () {
    if (searchWindow.classList.contains("open")) return closeSideWindows();
    openSideWindow(searchWindow);
    searchInput.focus();
});

document.getElementById("archive-close").addEventListener("click", closeSideWindows);
document.getElementById("search-close").addEventListener("click", closeSideWindows);
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeSideWindows();
});


// 2. OLD SKIES

async function loadSkies() {
    const list = document.getElementById("archive-list");
    try {
        const response = await fetch("/api/skies");
        const skies = await response.json();

        list.innerHTML = "";
        for (const sky of skies) {
            const today = sky.number === skies[0].number; // newest one is today
            let line = sky.count === 0 ? "no one read this one"
                : sky.count + (sky.count === 1 ? " reading" : " readings") + " · most seen: " + sky.top;

            list.appendChild(listItem(
                "Sky #" + sky.number + " · " + niceDate(sky.day) + (today ? " (today)" : ""),
                line,
                today ? "/" : "/?day=" + sky.day,
                sky.day === SKY_DAY
            ));
        }
    } catch (error) {
        console.log("couldn't get the old skies:", error);
    }
}


// 3. SEARCH

document.getElementById("search-form").addEventListener("submit", async function (event) {
    event.preventDefault(); // don't let the page reload

    const q = searchInput.value.trim();
    const info = document.getElementById("search-info");
    const list = document.getElementById("search-list");
    if (q === "") return;

    try {
        // the search goes in the url, like /api/search?q=a%20dog
        const response = await fetch("/api/search?q=" + encodeURIComponent(q));
        const result = await response.json();

        list.innerHTML = "";
        if (result.total === 0) {
            info.textContent = "No one has seen \"" + result.query + "\" yet. Maybe you'll be the first.";
            return;
        }

        // how many different skies it showed up on
        const skies = new Set(result.results.map(r => r.day)).size;
        info.textContent = "Seen " + result.total + (result.total === 1 ? " time" : " times")
            + (result.total > result.results.length ? ", here are the newest " + result.results.length
                : " on " + skies + (skies === 1 ? " sky" : " skies")) + ". Click one to see the cloud.";

        for (const r of result.results) {
            // the link opens that day's sky with the cloud already picked
            list.appendChild(listItem(
                "“" + r.text + "”",
                "Sky #" + r.number + " · " + niceDate(r.day),
                "/?day=" + r.day + "&cloud=" + r.cloud,
                false
            ));
        }
    } catch (error) {
        console.log("couldn't search:", error);
    }
});


// 4. HELPERS

// one row in a list. textContent so nobody can sneak html in through a reading
function listItem(title, small, link, here) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = link;
    a.textContent = title;
    if (here) a.classList.add("here");
    const sub = document.createElement("small");
    sub.textContent = small;
    a.appendChild(sub);
    li.appendChild(a);
    return li;
}

// "2026-12-05" turns into "Sat, Dec 5"
function niceDate(day) {
    return new Date(day + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}
