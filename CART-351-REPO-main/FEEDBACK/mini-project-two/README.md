# Mini-Project Two Feedback

**CART 351 · Fall 2026 · Benjamin Macknofsky**

---

## The Confession Oracle
**By:** Jeany

### What it is
A fortune teller that takes from you before it gives anything back. You click Enter and land on the "Terms of Exchange," 100 clauses you have to scroll all the way through before the I Agree button unlocks. Then the Oracle asks you four "offerings," like your first name and the last time you lied. After that you confess something you've never said, and you get someone else's confession back as your fortune. At the end you get a receipt of everything it secretly collected (how long you spent on the terms, how many times you scrolled back up, how long you hesitated on each question) and a verdict from "the spirit realm." The last stop is the collective wall, where everyone's confessions float around the screen.

It's built with Flask and MongoDB now instead of a JSON file. The page moves between stages without reloading, and the hidden data is collected in JavaScript (scroll events, timers on each question) and sent along with your confession in a fetch POST. The Oracle won't hand you back your own confession, since it sends your id and the server skips it. On the wall, a confession gets bigger the more times it's been given out, and fades over a few days but never all the way.

### What was super
The terms. Clauses like "Your scroll speed has already told us what kind of person you are" and "Do not bother scrolling back up. We noticed that too" are so funny, and then the receipt at the end shows it really was counting. That's the moment the whole thing clicks. I laughed reading the terms, and then got a little creeped out when I realized none of it was a joke.

The questions are sneaky in a good way. It feels like a personal moment, but the answers don't matter at all, it's the pauses that get taken. The Pokémon Go comparison in the write-up makes a lot of sense too. You agree to something huge without reading it, and the collecting starts right away.

It's also cool to see how much it grew since mini 1. Last time I said the fortune part could grow and the look could lean more into the mystical side, and now there's a whole journey before the fortune, a gloomy gradient with the orb following your mouse, and the wall from the README is real. The receipt is my favourite part visually, it's a perfect way to close it, like the paper your parents get after a reading.

### What was not so super
On the wall, the confessions float right on top of the receipt and the verdict, so it gets kind of hard to read when they overlap each other and the text underneath. Since the spots are random, a couple of them end up stacked.

The verdict only has a few set lines, so it's pretty much the same for everyone except the numbers. It says "the oracle highly doubts it" no matter what name you give, and the accuracy is a random number between 90 and 99.9. That fits the idea of a fake oracle, but on a second visit you can kind of see the trick.

One small technical thing: `requirements.txt` has local file paths from conda in it and doesn't list `pymongo` or `python-dotenv`, so someone cloning the repo couldn't install from it. A quick `pip freeze` or writing the packages by hand would fix it.

### Suggestion
I think it would be cool if the fortune actually used the data it took. Like if you hesitated the longest on "What are you afraid people will realize," the Oracle could pick a confession that's been echoed a lot, or one that has a word from your answers in it. That way the reading really is "calibrated to you," like the README says. Your idea of turning pronouns into "I" would fit really well with that too, so every fortune reads like it's about you. And the answers to the offerings could leak onto the wall next to the confessions, since the terms already said it could do that :P

---

## Emotion Garden
**By:** Weini Wang

### What it is
A garden where every feeling becomes a flower. You enter your name on the home page, then in the Emotion Garden you pick how you feel (Happy, Sad, Anxious, Calm, Angry or Hopeful), how strong it is, and leave a note if you want. Each feeling has its own pixel art flower, and the strength changes its size. You can filter the garden by feeling, and the weather changes with it: sun for happy, rain for sad, wind for anxious, snow for calm, storms for angry and a sunrise for hopeful. Clicking a flower highlights the other flowers with the same feeling, and your own flowers stand out from everyone else's. In My Garden, all your feelings grow on one branching plant, with an Emotion Timeline beside it showing each date, feeling, strength and note.

It's built with Flask and MongoDB, and it still reads the JSON file from mini 1 so the old flowers weren't lost. JavaScript fetches both with `Promise.all` and removes the duplicates. Flask works out the average strength of a feeling, and p5.js uses `map()` to turn it into how much rain or wind there is. Your name is saved in `localStorage` so My Garden knows whose plant to grow. The plant is an L-system (X becomes F[+X][-X]), so more feelings means more branches.

### What was super
The pixel art. Making six of your own flowers in Aseprite gives it so much personality, and picking them from real flower meanings, like lavender for calm and snowdrops for hope, is a really nice touch. The bending is my favourite detail. Cutting each flower into slices and moving the top more than the bottom so it bends like a real plant instead of floating is such a smart fix, and you can tell from the write-up how many tries it took to get there.

The weather is great too. I also made a sky that changes in my project, so I know how much tweaking that takes, and having the weather react to how strong everyone's feelings are on average is a cool way to show data without numbers. It fits what you said about wanting something welcoming instead of a chart.

My Garden is really sweet. Watching your feelings turn into one plant that keeps growing is a nice way to show that the bad days are part of it too. I also liked the hover on the timeline that makes the matching flower blink, and the thought behind the Delete button, that deleting a record doesn't mean the feeling was wrong.

### What was not so super
Since My Garden only goes by the name you type, anyone who types "Billy" can see Billy's notes and delete them. You said in the analysis it's not a real login, which is fair, but for a "safe space" with private notes it feels a little exposed. Even a small secret word with the name would help.

The 300 test flowers also all use the same six notes, so in the shared garden it's hard to tell which flowers are from real people. They already have `isDemo: true` on them, so they could be hidden or shown a bit faded once there are enough real ones.

### Suggestion
I think it would be cool if people could "water" someone else's flower, like a little anonymous reaction that says "me too" or "I hope it gets better." It would make the shared garden feel even more connected, and fits the idea of reminding people they're not alone. A watered flower could grow a bit bigger or get a little sparkle. Another idea would be a slider to see the garden on different days, so you could watch it grow over time since every record already has a date.

---

## Cute ASCII Converter
**By:** Lilin Lim-Fauteux

### What it is
A converter that "cuteifies" your pictures by turning them into ASCII art. The home page has a big "welcome !" with ASCII bunnies, and there are two upload pages: one for regular pictures and a new one for GIFs. On the GIF page, you pick a background colour (different pinks, thistle or white) and a font colour (white, black, grey or pink), upload your GIF, and the page shows the original next to an animated ASCII version that plays frame by frame.

It's built with Flask and Pillow. Every frame gets resized, turned grayscale, and each pixel is swapped for a character based on how dark it is, from "@" for the darkest to "." for the lightest. For GIFs, it goes through every frame with `seek()`, then draws the characters back onto an image in the colours you picked and saves a new animated GIF with the same speed as the original. The ASCII frames are also sent back to the page, where `setInterval` swaps them to animate it.

### What was super
The idea of "cuteifying" data is so wholesome. After all the creepy data projects this term, it's nice to see one that just wants to make something cute because cute things bring joy. The pink, the kaomojis like ★〜（ゝ。∂๑）and the ASCII bunnies on the home page all fit that perfectly.

Taking the GIF suggestion from class and making it work is a real step up. Going from only grabbing the first frame to looping through every frame and rebuilding a whole animated GIF is not easy, and keeping the original frame speed is a nice detail. I also liked that you added black, white and grey fonts because some characters were hard to read, so other people wouldn't have trouble either. That's a thoughtful reason for a feature.

The write-up is also really clear about what went wrong, like doubled folders and the MongoDB part, and how you started double checking your code because of it. That kind of reflection is super useful.

### What was not so super
The colours you pick don't show up on the page. The coloured GIF gets saved in the uploads folder, but the page only shows the plain text version, so you can't see your choice unless you go into the folder. The colour buttons are also named "colour one" to "colour six," and nothing shows which one is picked, so it's hard to know what you're choosing.

The ASCII also comes out a bit stretched up and down. Each character is about twice as tall as it is wide, so keeping the image's normal height makes it look taller than the original. Multiplying the new height by about 0.55 in `resize_image` would make it look much closer to the real picture.

### Suggestion
I think it would be cool to show the saved coloured GIF right on the page with a download button, so people can take their cute ASCII GIF and use it in their bios or statuses like you mentioned. The colour buttons could be filled with their colour too, so you can see it before you pick. And since you said a gallery would be nice, once MongoDB works, it could save each GIF's path and colours and show everyone's ASCII GIFs on one page, which would fit really well with the online, forum feel of ASCII art.
