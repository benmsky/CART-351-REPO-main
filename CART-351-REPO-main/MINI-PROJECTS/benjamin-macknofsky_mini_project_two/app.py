# CLOUD READING 2 - CART 351 Mini-Project Two
# same flask side as mini 1, but the readings live in mongodb now instead of a json file
from flask import Flask, render_template, request, jsonify
from flask_pymongo import PyMongo
from dotenv import load_dotenv
from datetime import datetime, timezone, date, timedelta
from zoneinfo import ZoneInfo
import os
import re

# the mongo login is in the .env (never goes on github)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
load_dotenv(os.path.join(BASE_DIR, ".env"))
db_name = os.getenv("DATABASE_NAME")
uri = os.getenv("MONGODB_URI") + f"/{db_name}?retryWrites=true&w=majority"

app = Flask(__name__)
app.config["MONGO_URI"] = uri
mongo = PyMongo(app)

# all the readings go in here, one document per reading
readings = mongo.db.cloudReadings

# 7 clouds, has to match clouds.js
NUM_CLOUDS = 7

# 40 letters max, plenty for a cloud
MAX_LENGTH = 40

# a new sky every day, like wordle. the day flips at midnight montreal time
HOME_ZONE = ZoneInfo("America/Toronto")
# sky #1 was nov 16, the day I presented mini 1
FIRST_SKY = date(2026, 11, 16)


# today's date as text, like "2026-12-07"
def today_key():
    return datetime.now(HOME_ZONE).strftime("%Y-%m-%d")


# which sky number a day is, like wordle's puzzle number
def sky_number(day):
    return (date.fromisoformat(day) - FIRST_SKY).days + 1


# turns mongo documents into the same shape the page already knows from mini 1:
# { "3": [ {"text": "a dog", "time": "..."} ], "5": [...] }
def group_by_cloud(docs):
    grouped = {}
    for d in docs:
        grouped.setdefault(str(d["cloud"]), []).append({
            "text": d["text"],
            "time": d["time"].isoformat(timespec="seconds")
        })
    return grouped


# main page. it gets told what day it is so it knows which sky to draw
@app.route("/")
def index():
    day = today_key()
    # ?day=2026-12-05 shows an older sky instead (no future skies, no peeking)
    asked = request.args.get("day", "")
    try:
        if FIRST_SKY <= date.fromisoformat(asked) <= date.fromisoformat(day):
            day = asked
    except ValueError:
        pass
    return render_template("index.html", day=day, sky_number=sky_number(day), is_today=(day == today_key()))


# FETCH POST: someone saw something, it gets saved in mongo
# looks like {"cloud": 3, "guess": "a dog"}
@app.route("/api/guess", methods=["POST"])
def add_guess():
    data = request.get_json(silent=True) or {}

    # make sure it's a real cloud (0 to 6)
    cloud = data.get("cloud")
    if not isinstance(cloud, int) or cloud < 0 or cloud >= NUM_CLOUDS:
        return jsonify({"error": "that cloud doesn't exist"}), 400

    # clean it up, no empty ones, cut it off if it's too long
    guess = " ".join(str(data.get("guess", "")).split())
    if guess == "":
        return jsonify({"error": "you have to see something"}), 400
    guess = guess[:MAX_LENGTH]

    day = today_key()
    readings.insert_one({
        "cloud": cloud,
        "text": guess,
        "time": datetime.now(timezone.utc),
        "day": day  # which day's sky it was
    })

    # send back everything people said about that cloud today
    found = readings.find({"cloud": cloud, "day": day}).sort("time", 1)
    return jsonify({"cloud": cloud, "readings": group_by_cloud(found).get(str(cloud), [])})


# FETCH GET: the page wants the readings for one day's sky (today if it doesn't say)
@app.route("/api/guesses")
def get_guesses():
    day = request.args.get("day", today_key())
    return jsonify(group_by_cloud(readings.find({"day": day}).sort("time", 1)))


# FETCH GET: the list of every sky so far for the old skies window, newest first
# each one has how many readings it got and what people saw the most
@app.route("/api/skies")
def get_skies():
    # mongo counts how many times each thing got said on each day
    counted = readings.aggregate([
        {"$group": {"_id": {"day": "$day", "text": {"$toLower": "$text"}}, "count": {"$sum": 1}}},
        {"$sort": {"count": -1}}
    ])
    totals, top = {}, {}
    for c in counted:
        day = c["_id"]["day"]
        totals[day] = totals.get(day, 0) + c["count"]
        top.setdefault(day, c["_id"]["text"])  # sorted already so the first one is the most said

    today = date.fromisoformat(today_key())
    skies = []
    for n in range((today - FIRST_SKY).days, -1, -1):
        day = (FIRST_SKY + timedelta(days=n)).isoformat()
        skies.append({"day": day, "number": sky_number(day), "count": totals.get(day, 0), "top": top.get(day, "")})
    return jsonify(skies)


# FETCH GET: search every reading ever for a word, like ?q=dog
# it finds it anywhere in the reading, so "dog" finds "a dog" and "hotdog" too
@app.route("/api/search")
def search():
    q = " ".join(request.args.get("q", "").split())[:MAX_LENGTH]
    if q == "":
        return jsonify({"query": q, "total": 0, "results": []})

    # re.escape so stuff like "?" or "." just counts as a normal letter
    query = {"text": {"$regex": re.escape(q), "$options": "i"}}
    found = readings.find(query).sort("time", -1).limit(60)
    results = [{"text": d["text"], "day": d["day"], "number": sky_number(d["day"]), "cloud": d["cloud"]} for d in found]
    return jsonify({"query": q, "total": readings.count_documents(query), "results": results})


#run
# only runs on my laptop
if __name__ == "__main__":
    app.run(debug=True)
