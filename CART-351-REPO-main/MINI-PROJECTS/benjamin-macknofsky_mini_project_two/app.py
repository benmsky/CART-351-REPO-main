# CLOUD READING 2 - CART 351 Mini-Project Two
# same flask side as mini 1, but the readings live in mongodb now instead of a json file
from flask import Flask, render_template, request, jsonify
from flask_pymongo import PyMongo
from dotenv import load_dotenv
from datetime import datetime, timezone
import os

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


# main page
@app.route("/")
def index():
    return render_template("index.html")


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

    now = datetime.now(timezone.utc)
    readings.insert_one({
        "cloud": cloud,
        "text": guess,
        "time": now,
        "day": now.strftime("%Y-%m-%d")  # which day's sky it was (for later)
    })

    # send back everything people said about that cloud
    found = readings.find({"cloud": cloud}).sort("time", 1)
    return jsonify({"cloud": cloud, "readings": group_by_cloud(found).get(str(cloud), [])})


# FETCH GET: the page wants all the readings
@app.route("/api/guesses")
def get_guesses():
    return jsonify(group_by_cloud(readings.find().sort("time", 1)))


#run
# only runs on my laptop
if __name__ == "__main__":
    app.run(debug=True)
