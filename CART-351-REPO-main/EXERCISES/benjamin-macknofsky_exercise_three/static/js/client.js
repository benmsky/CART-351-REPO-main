/* PLEASE DO NOT CHANGE THIS FRAMEWORK ....
the get requests are all implemented and working ... 
so there is no need to alter ANY of the existing code: 
rather you just ADD your own ... */

window.onload = function () {
  document.querySelector("#queryChoice").selectedIndex = 0;
  //create once :)
  let description = document.querySelector("#Ex4_title");
  //array to hold the dataPoints
  let dataPoints = [];

  // /**** GeT THE DATA initially :: default view *******/
  // /*** no need to change this one  **/
  runQueryDefault("onload");

  /***** Get the data from drop down selection ****/
  let querySelectDropDown = document.querySelector("#queryChoice");

  querySelectDropDown.onchange = function () {
    console.log(this.value);
    let copyVal = this.value;
    console.log(copyVal);
    runQuery(copyVal);
  };

  /******************* RUN QUERY***************************  */
  async function runQuery(queryPath) {
    // // //build the url -end point
    const url = `/${queryPath}`;
    try {
      let res = await fetch(url);
      let resJSON = await res.json();
      console.log(resJSON);

      //reset the
      document.querySelector("#childOne").innerHTML = "";
      description.textContent = "";
      document.querySelector("#parent-wrapper").style.background =
        "rgba(51,102,255,.2)";

      switch (queryPath) {
        case "default": {
          displayAsDefault(resJSON);
          break;
        }
        case "one": {
          //sabine done
          displayInCirclularPattern(resJSON);
          break;
        }
        case "two": {
          //sabine done
          displayByGroups(resJSON, "weather", "eventName");
          break;
        }
        /***** TO DO FOR EXERCISE 4 *************************
         ** 1: Once you have implemented the mongodb query in server.py,
         ** you will receive it from the get request (THE FETCH HAS ALREADY BEEN IMPLEMENTED:: SEE ABOVE) 
         ** and will automatically will enter into the correct select case
         **  - based on the value that the user chose from the drop down list...)
         ** You need to design and call a custom display function FOR EACH query that you construct ...
         ** 4 queries - I want 4 UNIQUE display functions - you can use the ones I created
         ** as inspiration ONLY - DO NOT just copy and change colors ... experiment, explore, change ...
         ** you can create your own custom objects - but NO images, video or sound... (will get 0).
         ** bonus: if your visualizations(s) are interactive or animate.
         ****/
        case "three": {
          console.log("three")
          displayAsFlowers(resJSON);
          break;
        }
        case "four": {
          console.log("four")
          displayAsEventRows(resJSON);
          break;
        }

        case "five": {
          console.log("five")
          displayAsDropStacks(resJSON);
          break;
        }
        case "six": {
          console.log("six")
          displayAsRain(resJSON);
          break;
        }
        default: {
          console.log("default case");
          break;
        }
      } //switch
    } catch (err) {
      console.log(err);
    }
  }
  //will make a get request for the data ...

  /******************* RUN DEFAULT QUERY***************************  */
  async function runQueryDefault(queryPath) {
    // // //build the url -end point
    const url = `/${queryPath}`;
    try {
      let res = await fetch(url);
      let resJSON = await res.json();
      console.log(resJSON);
      displayAsDefault(resJSON);
    } catch (err) {
      console.log(err);
    }
  }
  /*******************DISPLAY AS GROUP****************************/

  function displayByGroups(resultObj, propOne, propTwo) {
    dataPoints = [];
    let finalHeight = 0;
    //order by WEATHER and Have the event names as the color  ....

    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(51, 153, 102,1)";
    description.textContent = "BY WEATHER AND ALSO HAVE EVENT NAMES {COLOR}";
    description.style.color = "rgb(179, 230, 204)";

    let coloredEvents = {};
    let resultSet = resultObj.results;

    //reget
    let possibleEvents = resultObj.events;
    let possibleColors = [
      "rgb(198, 236, 217)",
      "rgb(179, 230, 204)",
      "rgb(159, 223, 190)",
      "rgb(140, 217, 177)",
      "rgb(121, 210, 164)",
      "rgb(102, 204, 151)",
      "rgb(83, 198, 138)",
      "rgb(64, 191, 125)",
      "rgb(255, 204, 179)",
      "rgb(255, 170, 128)",
      "rgb(255, 153, 102)",
      "rgb(255, 136, 77)",
      "rgb(255, 119, 51)",
      "rgb(255, 102, 26)",
      "rgb(255, 85, 0)",
      "rgb(230, 77, 0)",
      "rgb(204, 68, 0)",
    ];

    for (let i = 0; i < possibleColors.length; i++) {
      coloredEvents[possibleEvents[i]] = possibleColors[i];
    }

    let offsetX = 20;
    let offsetY = 150;
    // find the weather of the first one ...
    let currentGroup = resultSet[0][propOne];
    console.log(currentGroup);
    let xPos = offsetX;
    let yPos = offsetY;

    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the EVENT ...
          coloredEvents[resultSet[i].event_name],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point_two"
        )
      );

      /** check if we have changed group ***/
      if (resultSet[i][propOne] !== currentGroup) {
        //update
        currentGroup = resultSet[i][propOne];
        offsetX += 150;
        offsetY = 150;
        xPos = offsetX;
        yPos = offsetY;
      }
      // if not just keep on....
      else {
        if (i % 10 === 0 && i !== 0) {
          xPos = offsetX;
          yPos = yPos + 15;
        } else {
          xPos = xPos + 15;
        }
      } //end outer else

      dataPoints[i].update(xPos, yPos);
      finalHeight = yPos;
    } //for

    document.querySelector("#childOne").style.height = `${finalHeight + 20}px`;
  } //function

  /*****************DISPLAY IN CIRCUlAR PATTERN:: <ONE>******************************/
  function displayInCirclularPattern(resultOBj) {
    //reset
    dataPoints = [];
    let xPos = 0;
    let yPos = 0;
    //for circle drawing
    let angle = 0;
    let centerX = window.innerWidth / 2;
    let centerY = 350;

    let scalar = 300;
    let yHeight = Math.cos(angle) * scalar + centerY;

    let resultSet = resultOBj.results;
    let coloredMoods = {};

    let possibleMoods = resultOBj.moods;
    let possibleColors = [
      "rgba(0, 64, 255,.5)",
      "rgba(26, 83, 255,.5)",
      "rgba(51, 102, 255,.7)",
      "rgba(51, 102, 255,.4)",
      "rgba(77, 121,255,.6)",
      "rgba(102, 140, 255,.6)",
      "rgba(128, 159, 255,.4)",
      "rgba(153, 179, 255,.3)",
      "rgba(179, 198, 255,.6)",
      "rgba(204, 217, 255,.4)",
    ];

    for (let i = 0; i < possibleMoods.length; i++) {
      coloredMoods[possibleMoods[i]] = possibleColors[i];
    }

    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(0, 26, 102,1)";
    description.textContent = "BY AFTER MOOD";
    description.style.color = "rgba(0, 64, 255,.5)";

    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].event_name,
          //map to the day ...
          coloredMoods[resultSet[i].after_mood],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point_two"
        )
      );
      /*** circle drawing ***/
      xPos = Math.sin(angle) * scalar + centerX;
      yPos = Math.cos(angle) * scalar + centerY;
      angle += 0.13;

      if (angle > 2 * Math.PI) {
        angle = 0;
        scalar -= 20;
      }
      dataPoints[i].update(xPos, yPos);
    } //for

    document.querySelector("#childOne").style.height = `${yHeight}px`;
  } //function

  /*****************DISPLAY AS DEFAULT GRID :: AT ONLOAD ******************************/
  function displayAsDefault(resultOBj) {
    //reset
    dataPoints = [];
    let xPos = 0;
    let yPos = 0;
    const NUM_COLS = 50;
    const CELL_SIZE = 20;
    let coloredDays = {};
    let resultSet = resultOBj.results;
    possibleDays = resultOBj.days;
    /*
  1: get the array of days (the second entry in the resultOBj)
  2: for each possible day (7)  - create a key value pair -> day: color and put in the
  coloredDays object
  */
    console.log(possibleDays);
    let possibleColors = [
      "rgb(255, 102, 153)",
      "rgb(255, 77, 136)",
      "rgb(255, 51, 119)",
      "rgb(255, 26, 102)",
      "rgb(255, 0, 85)",
      "rgb(255, 0, 85)",
      "rgb(255, 0, 85)",
    ];

    for (let i = 0; i < possibleDays.length; i++) {
      coloredDays[possibleDays[i]] = possibleColors[i];
    }
/* for through each result
1: create a new MyDataPoint object and pass the properties from the db result entry to the object constructor
2: set the color using the coloredDays object associated with the resultSet[i].day
3:  put into the dataPoints array.
**/
    //set background of parent ... for fun ..
    document.querySelector("#parent-wrapper").style.background =
      "rgba(255,0,0,.4)";
    description.textContent = "DEfAULT CASE";
    description.style.color = "rgb(255, 0, 85)";

    //last  element is the helper array...
    for (let i = 0; i < resultSet.length - 1; i++) {
      dataPoints.push(
        new myDataPoint(
          resultSet[i].dataId,
          resultSet[i].day,
          resultSet[i].weather,
          resultSet[i].start_mood,
          resultSet[i].after_mood,
          resultSet[i].after_mood_strength,
          resultSet[i].event_affect_strength,
          resultSet[i].evnet_name,
          //map to the day ...
          coloredDays[resultSet[i].day],
          //last parameter is where should this go...
          document.querySelector("#childOne"),
          //which css style///
          "point"
        )
      );

      /** this code is rather brittle - but does the job for now .. draw a grid of data points ..
//*** drawing a grid ****/
      if (i % NUM_COLS === 0) {
        //reset x and inc y (go to next row)
        xPos = 0;
        yPos += CELL_SIZE;
      } else {
        //just move along in the column
        xPos += CELL_SIZE;
      }
      //update the position of the data point...
      dataPoints[i].update(xPos, yPos);
    } //for
    document.querySelector("#childOne").style.height = `${yPos + CELL_SIZE}px`;
  } //function

  /***********************************************/
  /********** MY STUFF FOR EXERCISE 3 (three -> six) **********/

  // id of whatever animation is running so it can be stopped
  let animId = null;

  function stopAnim() {
    if (animId !== null) {
      cancelAnimationFrame(animId);
      animId = null;
    }
    // childOne sticks around between views so clear my handlers off it too
    let container = document.querySelector("#childOne");
    container.onclick = null;
    container.onmousemove = null;
    container.onmouseleave = null;
  }

  // shortcut so i dont have to write out every field each time
  function makePoint(entry, color, cssStyle) {
    return new myDataPoint(
      entry.dataId,
      entry.day,
      entry.weather,
      entry.start_mood,
      entry.after_mood,
      entry.after_mood_strength,
      entry.event_affect_strength,
      entry.event_name,
      color,
      document.querySelector("#childOne"),
      cssStyle
    );
  }

  // text label placed somewhere in childOne
  function makeLabel(text, x, y, cssStyle) {
    let label = document.createElement("div");
    label.classList.add(cssStyle);
    label.textContent = text;
    label.style.left = x + "px";
    label.style.top = y + "px";
    document.querySelector("#childOne").appendChild(label);
    return label;
  }

  // one tooltip per view, shows the info of whatever point is hovered
  function makeTooltip() {
    let tip = document.createElement("div");
    tip.classList.add("tip");
    document.querySelector("#childOne").appendChild(tip);
    return tip;
  }

  function addHover(point, tip) {
    point.container.addEventListener("mouseenter", function () {
      tip.innerHTML = `${point.event_name}<br>${point.day}, ${point.weather}<br>
        ${point.start_mood} &rarr; ${point.after_mood} (${point.am_strength})<br>
        effect strength: ${point.event_affect_strength}`;
      tip.style.left = point.x + 20 + "px";
      tip.style.top = point.y - 10 + "px";
      tip.style.display = "block";
    });
    point.container.addEventListener("mouseleave", function () {
      tip.style.display = "none";
    });
  }

  // usable width inside the wrapper
  function viewWidth() {
    return document.querySelector("#parent-wrapper").clientWidth - 120;
  }

  /***************** THREE :: positive after moods as flowers ******************/
  function displayAsFlowers(resultObj) {
    stopAnim();
    dataPoints = [];
    let resultSet = resultObj.results;
    let moodList = resultObj.moods;
    let container = document.querySelector("#childOne");

    document.querySelector("#parent-wrapper").style.background = "rgb(255, 244, 230)";
    description.textContent = "POSITIVE AFTER MOODS :: ONE FLOWER PER MOOD, BIGGER PETAL = STRONGER MOOD";
    description.style.color = "rgb(214, 96, 77)";

    let petalColors = {
      happy: "rgb(255, 179, 71)",
      neutral: "rgb(214, 196, 168)",
      calm: "rgb(120, 190, 180)",
      serene: "rgb(160, 160, 230)",
      well: "rgb(240, 120, 140)",
    };

    // where each flower sits + how many petals it has so far
    let w = viewWidth();
    let centers = {};
    for (let i = 0; i < moodList.length; i++) {
      centers[moodList[i]] = { x: (w / moodList.length) * (i + 0.5), y: 220, count: 0 };
      makeLabel(moodList[i], centers[moodList[i]].x - 30, 400, "vis-label");
    }

    let tip = makeTooltip();
    const GOLDEN = 137.5 * (Math.PI / 180);

    for (let i = 0; i < resultSet.length; i++) {
      let mood = resultSet[i].after_mood;
      let point = makePoint(resultSet[i], petalColors[mood], "petal");
      // sunflower spiral: each new petal turns by the golden angle
      let k = centers[mood].count++;
      point.k = k;
      point.angle = k * GOLDEN;
      point.radius = 7 * Math.sqrt(k);
      point.center = centers[mood];
      let size = 4 + point.am_strength * 1.6;
      point.container.style.width = size + "px";
      point.container.style.height = size + "px";
      point.size = size;
      addHover(point, tip);
      dataPoints.push(point);
    }
    container.style.height = "440px";
    // keep my own reference, if dataPoints gets replaced another view took over
    let myPoints = dataPoints;

    // slow spin + breathing
    function animate(time) {
      if (dataPoints !== myPoints) return;
      let t = time / 1000;
      for (let i = 0; i < myPoints.length; i++) {
        let p = myPoints[i];
        let r = p.radius * (1 + 0.05 * Math.sin(t * 1.5 - p.k * 0.15));
        let a = p.angle + t * 0.1;
        p.update(p.center.x + Math.cos(a) * r - p.size / 2, p.center.y + Math.sin(a) * r - p.size / 2);
      }
      animId = requestAnimationFrame(animate);
    }
    animId = requestAnimationFrame(animate);
  }

  /***************** FOUR :: everything sorted by event, one row per event ******************/
  function displayAsEventRows(resultObj) {
    stopAnim();
    dataPoints = [];
    let resultSet = resultObj.results;
    let container = document.querySelector("#childOne");

    document.querySelector("#parent-wrapper").style.background = "rgb(28, 28, 36)";
    description.textContent = "ALL ENTRIES BY EVENT :: TICK HEIGHT = HOW MUCH THE EVENT AFFECTED THEM, COLOR = AFTER MOOD";
    description.style.color = "rgb(230, 230, 240)";

    let moodColors = {
      happy: "rgb(255, 196, 0)",
      sad: "rgb(80, 120, 220)",
      angry: "rgb(230, 60, 50)",
      neutral: "rgb(170, 170, 170)",
      calm: "rgb(100, 200, 180)",
      anxious: "rgb(190, 110, 230)",
      serene: "rgb(150, 220, 255)",
      moody: "rgb(120, 90, 140)",
      well: "rgb(120, 220, 110)",
      hurt: "rgb(200, 80, 120)",
    };

    const ROW_H = 30;
    const MAX_TICK = 27;
    const LABEL_W = 260;
    const STEP = 5;

    let tip = makeTooltip();
    let rows = {}; // event name -> its points
    let row = -1;
    let currentEvent = null;
    let xPos = LABEL_W;

    for (let i = 0; i < resultSet.length; i++) {
      // data is already sorted by event, so a new name = new row
      if (resultSet[i].event_name !== currentEvent) {
        currentEvent = resultSet[i].event_name;
        row++;
        xPos = LABEL_W;
        rows[currentEvent] = [];
        let label = makeLabel(currentEvent, 0, row * ROW_H + 10, "row-label");
        label.dataset.event = currentEvent;
        label.addEventListener("mouseenter", function () {
          highlightRow(this.dataset.event);
        });
        label.addEventListener("mouseleave", function () {
          highlightRow(null);
        });
      }

      let point = makePoint(resultSet[i], moodColors[resultSet[i].after_mood], "tick");
      let h = point.event_affect_strength * 3;
      point.container.style.height = "0px";
      // bottoms line up on the row baseline
      point.update(xPos, row * ROW_H + MAX_TICK - h);
      point.targetH = h;
      addHover(point, tip);
      rows[currentEvent].push(point);
      dataPoints.push(point);
      xPos += STEP;
    }
    container.style.height = (row + 1) * ROW_H + 20 + "px";

    // ticks grow in one after another
    dataPoints.forEach(function (p, i) {
      setTimeout(function () {
        p.container.style.height = p.targetH + "px";
      }, i * 2);
    });

    // hovering an event name fades every other row
    function highlightRow(eventName) {
      for (let name in rows) {
        let faded = eventName !== null && name !== eventName;
        rows[name].forEach(function (p) {
          p.container.style.opacity = faded ? 0.12 : 1;
        });
      }
    }
  }

  /***************** FIVE :: monday vs tuesday, stacked by effect strength ******************/
  function displayAsDropStacks(resultObj) {
    stopAnim();
    dataPoints = [];
    let resultSet = resultObj.results;
    let container = document.querySelector("#childOne");

    document.querySelector("#parent-wrapper").style.background = "rgb(235, 240, 250)";
    description.textContent = "MONDAY (UP) VS TUESDAY (DOWN) :: EACH COLUMN IS AN EFFECT STRENGTH FROM 1 TO 9 :: CLICK TO DROP AGAIN";
    description.style.color = "rgb(40, 60, 120)";

    const DOT = 11;
    const GAP = 2;
    const MID = 200;
    let w = viewWidth();
    let colW = w / 10;

    // light to dark blue as the effect gets stronger
    function strengthColor(s) {
      let light = 210 - s * 18;
      return `rgb(${light - 60}, ${light - 20}, 255)`;
    }

    // count how many dots are already in each (day, strength) stack
    let stacks = { Monday: {}, Tuesday: {} };
    for (let s = 1; s <= 9; s++) {
      stacks.Monday[s] = 0;
      stacks.Tuesday[s] = 0;
      makeLabel(s, colW * s - 4, MID - 8, "axis-label");
    }
    makeLabel("MONDAY", 0, MID - 60, "vis-label");
    makeLabel("TUESDAY", 0, MID + 40, "vis-label");

    let tip = makeTooltip();

    for (let i = 0; i < resultSet.length; i++) {
      let s = resultSet[i].event_affect_strength;
      let day = resultSet[i].day;
      let point = makePoint(resultSet[i], strengthColor(s), "drop-dot");
      let n = stacks[day][s]++;
      // a few dots per row so the stacks dont get too tall
      let col = n % 3;
      let level = Math.floor(n / 3);
      point.targetX = colW * s - DOT * 1.5 + col * (DOT + GAP);
      if (day === "Monday") {
        point.targetY = MID - 24 - level * (DOT + GAP);
      } else {
        point.targetY = MID + 16 + level * (DOT + GAP);
      }
      addHover(point, tip);
      dataPoints.push(point);
    }
    container.style.height = MID * 2 + "px";
    let myPoints = dataPoints;

    // dots fall in from above, weakest first since the data comes sorted
    function drop() {
      if (animId !== null) cancelAnimationFrame(animId);
      let start = performance.now();
      myPoints.forEach(function (p) {
        p.update(p.targetX, -40);
      });
      function animate(time) {
        if (dataPoints !== myPoints) return;
        let done = true;
        for (let i = 0; i < myPoints.length; i++) {
          let p = myPoints[i];
          let t = (time - start - i * 6) / 600;
          t = Math.max(0, Math.min(1, t));
          if (t < 1) done = false;
          // ease out with a tiny bounce at the end
          let e = 1 - Math.pow(1 - t, 3) + Math.sin(t * Math.PI) * 0.06;
          p.update(p.targetX, -40 + (p.targetY + 40) * e);
        }
        if (!done) animId = requestAnimationFrame(animate);
      }
      animId = requestAnimationFrame(animate);
    }
    container.onclick = drop;
    drop();
  }

  /***************** SIX :: both moods negative, as rain grouped by weather ******************/
  function displayAsRain(resultObj) {
    stopAnim();
    dataPoints = [];
    let resultSet = resultObj.results;
    let container = document.querySelector("#childOne");

    document.querySelector("#parent-wrapper").style.background = "rgb(30, 36, 48)";
    description.textContent = "NEGATIVE BEFORE AND AFTER :: ONE COLUMN OF RAIN PER WEATHER, FASTER DROP = STRONGER EFFECT :: HOVER A COLUMN";
    description.style.color = "rgb(170, 190, 220)";

    const HEIGHT = 460;
    let w = viewWidth();

    // first pass: find the weather groups in the order they come back
    let groups = [];
    for (let i = 0; i < resultSet.length; i++) {
      if (groups.length === 0 || groups[groups.length - 1].name !== resultSet[i].weather) {
        groups.push({ name: resultSet[i].weather, count: 0 });
      }
      groups[groups.length - 1].count++;
    }
    let colW = w / groups.length;
    groups.forEach(function (g, i) {
      g.x = colW * i;
      makeLabel(`${g.name} (${g.count})`, g.x + 10, HEIGHT - 30, "rain-label");
    });

    let groupIndex = -1;
    let currentWeather = null;
    for (let i = 0; i < resultSet.length; i++) {
      if (resultSet[i].weather !== currentWeather) {
        currentWeather = resultSet[i].weather;
        groupIndex++;
      }
      let point = makePoint(resultSet[i], "rgba(140, 170, 230, 0.7)", "raindrop");
      point.group = groupIndex;
      point.baseX = groups[groupIndex].x + 10 + Math.random() * (colW - 30);
      point.y = Math.random() * HEIGHT;
      point.speed = 0.6 + point.event_affect_strength * 0.35;
      dataPoints.push(point);
    }
    container.style.height = HEIGHT + "px";
    let myPoints = dataPoints;

    // hovering a column lights up its rain
    let hovered = -1;
    container.onmousemove = function (event) {
      let x = event.clientX - container.getBoundingClientRect().left;
      hovered = Math.floor(x / colW);
    };
    container.onmouseleave = function () {
      hovered = -1;
    };

    function animate() {
      if (dataPoints !== myPoints) return;
      for (let i = 0; i < myPoints.length; i++) {
        let p = myPoints[i];
        let y = p.y + p.speed;
        if (y > HEIGHT - 50) y = -20;
        p.update(p.baseX, y);
        p.container.style.background =
          p.group === hovered ? "rgba(255, 255, 255, 0.95)" : "rgba(140, 170, 230, 0.7)";
      }
      animId = requestAnimationFrame(animate);
    }
    animId = requestAnimationFrame(animate);
  }
};
