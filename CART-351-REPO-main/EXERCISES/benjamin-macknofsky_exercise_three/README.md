# CART 351 Exercise 3: Patterns and MongoDB

Benjamin Macknofsky

All four queries are written in `server.py` and run in MongoDB, so nothing is filtered in JavaScript. Each visualization is its own function in `static/js/client.js`, and the styles I added are at the bottom of `static/css/dataStuff.css`. I didn't change any of the existing template code.

To run it, put your own `.env` in this folder (it's left out of the repo on purpose), activate an environment with `flask`, `flask_pymongo` and `python-dotenv`, and run `python server.py`.

---

## Query three: positive after moods

```python
mongo.db.dataStuff.find({"after_mood": {"$in": positive_moods}})
```

`find()` takes a filter document. `$in` matches any entry whose `after_mood` is one of the values in the `positive_moods` list at the top of `server.py` (happy, neutral, calm, serene, well). Every other entry is left out by the database before anything gets sent back. I also return `positive_moods` with the results so the client knows which groups to draw.

### Visualization: flowers

![query three](screenshots/three.png)

Each positive mood becomes a flower, and each entry is one petal. The petals are placed in a sunflower spiral: every new petal turns by the golden angle (about 137.5°) and sits a bit further out, so a bigger flower means more people ended up in that mood. Petal size comes from `after_mood_strength`, so stronger moods show up as bigger petals. The flowers slowly turn and breathe, and hovering a petal shows that entry's event, day, weather and moods.

I wanted the good moods to feel like something growing, and the spiral packs the points together naturally without needing a grid.

---

## Query four: everything sorted by event name

```python
mongo.db.dataStuff.find().sort("event_name", 1)
```

An empty `find()` returns every entry. `.sort("event_name", 1)` sorts them alphabetically by event name (`1` is ascending, `-1` would be descending), so all entries for the same event come back next to each other.

### Visualization: event rows

![query four](screenshots/four.png)

Because the data arrives sorted, every time the event name changes the visualization starts a new row. Each row is one event, and each entry in it is a thin vertical tick. The tick's height is `event_affect_strength` (how much the event affected the person) and its colour is the `after_mood`. The ticks grow in one after another when the view loads. Hovering an event name fades out every other row so one event can be read on its own, and hovering a tick shows its details.

It reads a bit like a barcode or a soundwave for each activity, so you can compare at a glance which events are longer (more entries), which hit harder (taller ticks), and which moods they tend to leave people in.

---

## Query five: Monday or Tuesday, sorted by effect strength

```python
mongo.db.dataStuff.find({"day": {"$in": ["Monday", "Tuesday"]}}).sort("event_affect_strength", 1)
```

The filter uses `$in` again, this time on `day`, so only Monday and Tuesday entries are kept. Then `.sort("event_affect_strength", 1)` orders them from the weakest effect (1) to the strongest (9).

### Visualization: Monday vs Tuesday stacks

![query five](screenshots/five.png)

There's one column per effect strength from 1 to 9. Monday entries stack upward from the middle line and Tuesday entries stack downward, so the two days mirror each other and are easy to compare. Colour goes from light to dark blue as the effect gets stronger. The dots fall into place in the order the query returns them, so you can see the sort happen: the weak ones land first and the strong ones last. Clicking anywhere drops them again, and hovering a dot shows its details.

---

## Query six: both moods negative, sorted by weather

```python
mongo.db.dataStuff.find({
    "start_mood": {"$in": negative_moods},
    "after_mood": {"$in": negative_moods}
}).sort("weather", 1)
```

When a filter has two fields, MongoDB only returns entries that match both, so this works like an AND: the person started in a negative mood and was still in one after the event. Both use the `negative_moods` list from the top of `server.py`. `.sort("weather", 1)` then groups the results alphabetically by weather.

### Visualization: rain

![query six](screenshots/six.png)

Each weather type becomes a column of rain, labelled with how many entries it has. Every entry is a raindrop that keeps falling and looping back to the top, and stronger `event_affect_strength` makes a drop fall faster. Hovering over a column lights up its rain in white so one weather can be picked out.

Since these are the entries where nothing got better, rain felt like the right mood for it, and splitting it by weather makes it easy to see whether bad days cluster around certain weather.

---

## Note on the mood lists

`neutral` and `calm` are in both `positive_moods` and `negative_moods` in the template, so those entries can show up in query three and query six. I used the lists as they were given instead of changing them.
