# CART 351 - flask + mongo
# the plant gallery but the data lives in the cloud now (mongodb atlas)

from flask import Flask, render_template, request, redirect, url_for, session, Response
# flask_pymongo instead of plain pymongo, makes it easier with flask
from flask_pymongo import PyMongo
from bson import json_util
from dotenv import load_dotenv
from datetime import datetime
import os

# grab the secret stuff from the .env (username, password, uri, db name)
load_dotenv()
db_user = os.getenv('MONGODB_USERNAME')
db_pass = os.getenv('MONGODB_PASSWORD')
db_name = os.getenv('DATABASE_NAME')
print(db_user)

# the uri has to point at my CART351 database
uri = os.getenv("MONGODB_URI")
uri = uri + f"/{db_name}?retryWrites=true&w=majority"

app = Flask(__name__)
app.config["MONGO_URI"] = uri
mongo = PyMongo(app)

# for the session (where the inserted ids go)
app.secret_key = 'BAD_SECRET_KEY'

# where uploaded images get saved
UPLOAD_FOLDER = 'static/uploads'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16 MB limit

# dates look like 2002-06-12
format_string = "%Y-%m-%d"

# connection check
try:
    print(mongo.cx)
    print(mongo.db)
    print(mongo.db.plantRepo)
    print("You successfully connected to MongoDB!")
except Exception as e:
    print(e)

# the one test insert from the start, commented out so it doesn't add one every time
# result = mongo.db.plantRepo.insert_one({"testKeyMon": "testValueMon"})
# print(result)


@app.route('/')
def index():
    return render_template("index.html")


# INSERTING

@app.route('/insertTestPage')
def insertTest():
    session.pop('ids', default=None)
    return render_template("testInsert.html")


@app.route('/insertMany')
def insertMany():
    # birthDate as real dates so I can search date ranges later
    data = [
        {'owner_name': 'Sarah',
         'plant_name': 'Snake Plant',
         'birthDate': datetime.strptime("2002-06-12", format_string),
         'geoLoc': 'Montreal',
         'descript': 'Description for the plant',
         'imagePath': 'images/one.png'
         },
        {'owner_name': 'Sarah',
         'plant_name': 'Cactus',
         'birthDate': datetime.strptime("2005-06-13", format_string),
         'geoLoc': 'Toronto',
         'descript': 'Description for the plant',
         'imagePath': 'images/seven.png'
         },
        {'owner_name': 'Sarah',
         'plant_name': 'Agapanthus',
         'birthDate': datetime.strptime("2003-03-19", format_string),
         'geoLoc': 'Halifax',
         'descript': 'Description for the plant',
         'imagePath': 'images/seventeen.png'
         },
        {'owner_name': 'Stephen',
         'plant_name': 'Baby Rubber Plant',
         'birthDate': datetime.strptime("1997-07-18", format_string),
         'geoLoc': 'Edinborough',
         'descript': 'Description for the plant',
         'imagePath': 'images/ten.png'
         },
        {'owner_name': 'Stephen',
         'plant_name': 'Dahlia',
         'birthDate': datetime.strptime("2000-05-06", format_string),
         'geoLoc': 'London',
         'descript': 'Description for the plant',
         'imagePath': 'images/thirteen.png'
         },
        {'owner_name': 'Harold',
         'plant_name': 'Daphne',
         'birthDate': datetime.strptime("2012-10-21", format_string),
         'geoLoc': 'New York',
         'descript': 'Description for the plant',
         'imagePath': 'images/three.png'
         },
        {'owner_name': 'Martha',
         'plant_name': 'Daylily',
         'birthDate': datetime.strptime("2017-08-21", format_string),
         'geoLoc': 'Paris',
         'descript': 'Description for the plant',
         'imagePath': 'images/nine.png'
         }
    ]
    try:
        result = mongo.db.plantRepo.insert_many(data)
        # ids turned into strings so the session can hold them
        session['ids'] = [str(i) for i in result.inserted_ids]
        return redirect(url_for('testIds'))
    except Exception as e:
        print(e)
        return str(e)


@app.route('/testIds')
def testIds():
    print(session.get('ids'))
    return render_template("testIds.html")


# VIEWING

@app.route('/viewResults')
def viewResults():
    # all of them
    result = mongo.db.plantRepo.find()

    # other queries from the lecture, swap one in to try it:
    # result = mongo.db.plantRepo.find_one({})   (just one, needs the single version of the template)
    # result = mongo.db.plantRepo.find({'points': {'$gt': 5}})
    # startTime = datetime.strptime("2003-01-12", format_string)
    # endTime = datetime.strptime("2010-01-12", format_string)
    # result = mongo.db.plantRepo.find({'birthDate': {'$gt': startTime}})
    # result = mongo.db.plantRepo.find({'$and': [{'birthDate': {'$gt': startTime}}, {'birthDate': {'$lt': endTime}}]})
    # result = mongo.db.plantRepo.find({'$or': [{'owner_name': 'Sarah'}, {'owner_name': 'Martha'}]}).sort("birthDate", 1)
    # result = mongo.db.plantRepo.find({'$or': [{'owner_name': 'Sarah'}, {'owner_name': 'Martha'}]}).sort("birthDate", -1).limit(2)
    # options = {'_id': 0, 'owner_name': 1, 'plant_name': 1, 'imagePath': 1}
    # result = mongo.db.plantRepo.find({'$or': [{'owner_name': 'Sarah'}, {'owner_name': 'Martha'}]}, options).sort("birthDate", -1).limit(3)

    # counting
    resultCount = mongo.db.plantRepo.count_documents({})
    # resultCount = mongo.db.plantRepo.count_documents({'owner_name': 'Sarah'})
    # resultCount = mongo.db.plantRepo.count_documents({"$or": [{'owner_name': 'Sarah'}, {'owner_name': 'Martha'}]})
    print(resultCount)

    return render_template("viewResults.html", result=result, resultCount=resultCount)


# UPDATING

@app.route('/updateOne')
def updateOne():
    try:
        mongo.db.plantRepo.find_one_and_update(
            {'plant_name': 'Agapanthus'},
            {'$set': {'descript': 'a more precise description'}}
        )
        return redirect(url_for("insertTest"))
    except Exception as e:
        print(e)
        return str(e)


# needs a doc with user 'maria' and points as an int (made in the atlas site)
@app.route('/updatePoints')
def updatePoints():
    try:
        mongo.db.plantRepo.find_one_and_update(
            {'user': 'maria'},
            {'$inc': {'points': 2}}
        )
        return redirect(url_for("insertTest"))
    except Exception as e:
        print(e)
        return str(e)


# only changes the first sarah it finds
@app.route('/updateOneRepeat')
def updateOneRepeat():
    try:
        mongo.db.plantRepo.find_one_and_update(
            {'owner_name': 'Sarah'},
            {'$set': {'descript': 'a more precise description for all sarahs', 'title': 'test123'}}
        )
        return redirect(url_for("insertTest"))
    except Exception as e:
        print(e)
        return str(e)


# changes every sarah
@app.route('/updateMany')
def updateMany():
    try:
        mongo.db.plantRepo.update_many(
            {'owner_name': 'Sarah'},
            {'$set': {'descript': 'a more precise description for all sarahs', 'title': 'testALL'}}
        )
        return redirect(url_for("insertTest"))
    except Exception as e:
        print(e)
        return str(e)


# INSERTING FROM THE FORM

@app.route('/insertDynamic')
def insertDynamic():
    return render_template("insertPlantMongo.html")


@app.route("/postPlantFormFetch", methods=['POST'])
def postPlantFormFetch():
    # same key as in the form
    uploadedfile = request.files['the_file']
    filePath = os.path.join(app.config['UPLOAD_FOLDER'], uploadedfile.filename)
    app.logger.info(filePath)
    uploadedfile.save(filePath)
    app.logger.info(uploadedfile.filename)

    dataToMongo = {
        'owner_name': request.form['o_name'],
        'plant_name': request.form['p_name'],
        'birthDate': datetime.strptime(request.form['a_date'], format_string),
        'geoLoc': request.form['plant-home'],
        'descript': request.form['a_descript'],
        'imagePath': f"uploads/{uploadedfile.filename}"
    }
    try:
        mongo.db.plantRepo.insert_one(dataToMongo)
        return ({"imagePath": filePath})
    except Exception as e:
        print(e)
        return ({"error": str(e)}), 500


# SEARCHING

@app.route('/viewAndSearchMongo')
def viewAndSearchMongo():
    return render_template("viewAndSearchMongo.html")


@app.route('/passToFlask')
def passToFlask():
    print(request.args)
    searchField = request.args['a_search']
    try:
        results = mongo.db.plantRepo.find({"owner_name": searchField})
        # mongo results have ids and dates json can't do on its own, json_util handles them
        return Response(json_util.dumps({"test-response": list(results)}), mimetype="application/json")
    except Exception as e:
        print(e)
        return ({"error": str(e)}), 500


app.run(debug=True)
