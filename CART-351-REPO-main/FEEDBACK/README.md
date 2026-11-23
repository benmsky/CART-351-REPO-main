# Mini-Project One Feedback

**CART 351 · Fall 2026 · Benjamin Macknofsky**

---

## What's the worst that could happen with your data?
**By:** Skyla Trousdale & Abhi

### What it is
A cookie vending machine that sells you your own data. There's a big blue 3D vending machine in the middle of the page that you can spin around, and the shelves are stocked with files, birthday cakes, pills, a little plane and cookies. You pick an item from the buttons on the side, it drops down, and the "price" is something about you: your free disk space, your RAM, the day you first visited, how many times you clicked or left the tab, or your city and internet provider. Then an AI bot ("gpt-luna-6") reads that data and roasts you with a fake personality profile, like "the ram hoarder with commitment issues," with good and bad traits at the bottom. The creepy red line at the bottom ("We utilize your remaining RAM to slow down your computer") is a nice touch.

It's built with Flask, uses fetch to send clicks and tab leaves to the server, pulls your location from your IP, and the vending machine was modelled and animated in Blender by Abhi and loaded in with three.js. It's even hosted live on Render, which is impressive since most of us just ran ours on localhost.

### What was super
The concept. It's such a silly take on something that's actually pretty scary, and that's what makes it work. It's almost absurd, a vending machine that sells you yourself, and then a bot judges you for it. I laughed, but it also made me think about how much random stuff websites can grab without asking.

As someone with ADD, the pills and the "you left this tab 6 times" stuff hit a little close to home lol. It felt like it was looking right at me, which I think is exactly the point. It's funny and uncomfortable at the same time.

It also connects really well to the readings. The Onuoha reading talks about how data you're fine sharing can lead to conclusions you never agreed to, and that's literally what the bot does. And the bot finding "patterns" in your RAM and making up a whole personality is a perfect example of the apophenia idea from the Steyerl reading.

I also liked seeing in Skyla's journal that this started as an idea for a "digital vending machine" that changes prices based on your postal code. It's cool to see how it grew from a note into a full project.

### What was not so super
Barely anything. The only tiny thing I noticed is that the RAM and disk numbers come from the computer running the server, not the person visiting, so on the live site everyone kind of gets roasted for the server's RAM. But that's actually pretty funny, since the bot is confidently judging you on data that isn't even yours, which is very Steyerl.

### Suggestion
I think it could be cool to save everyone's roasts to a JSON file and show a "hall of shame" wall of all the profiles the bot has written, so you could see how it judges different people and compare yourself to everyone else. Maybe the roast could also get meaner the more stuff you "buy" from the machine, but that's just an idea.

---

## CATCLAIM
**By:** Philippe Beauchemin & Nou Noune (Amélie Barrette)

### What it is
A 3D world where you walk around and put your cat on a wall. You start on a light blue intro screen, then you're in a first-person world with WASD, mouse to look, and space to jump. There's a green field, a blue sky, and a big white block that says "CLICK HERE TO UPLOAD UR CAT." You aim at it, click, upload a picture of your cat, and it gets stuck onto the block. Everyone else's cats show up as big cubes lined up across the field.

It's built with Flask and Three.js. The upload gets sent to the server with a fetch POST and saved in an uploads folder, and a fetch GET grabs all the past uploads so Three.js can put each one on a cube.

### What was super
I really liked the aesthetic. The flat green ground, the plain blue sky and the simple blocks reminded me of classic Roblox, like 2012 when I started playing. It's simple, but it felt nostalgic to me, and walking around in it was fun.

The cats were silly, and I loved that gifs worked on there. Some of the "cats" were a nice touch for variety #catboys!, which made it funnier.

It connects to the readings too. With Onuoha, it asks for cats, but people uploaded whatever they wanted and nothing checks, so the people decided what got collected, not the form. And with Steyerl, the whole field reads as "cats" even when some of them aren't, which is a small version of seeing patterns that aren't really there.

On a personal note, a miniscule part, very minor piece of the code in here came from *Escapism*, the project Phil and I made together last winter. Seeing it turn into something new and help him out made me feel giddy heheheh.

### What was not so super
It was good! If anything, it would just be nice to see more cats, since right now only the first 16 show up in the field. And it'd be cool if the cats stayed where you stuck them on the block after a reload, so they don't go back into the rows.

### Suggestion
I think it might be fun if where everyone placed their cat got saved in a JSON file, so the façade slowly fills up with everyone's cats over time. That could make the "claim" part of CATCLAIM feel even stronger. Maybe a little name tag under each cat too, if that fits what they're going for.

---

## The Confession Oracle
**By:** Jeany

### What it is
A fortune teller that runs on other people's secrets. The page says "Confess to us something you never said, oh you fortunate one," and you type a confession, like a secret, a sin or a regret. Then you ask the Oracle for your fortune, and it hands you back a random confession from someone else, with a little count of how many times it's been "echoed." Everything is written in this old-timey fortune teller voice, like "thy oracle" and "thou alone are the master of thy own path."

It's built with Flask. Your confession gets sent to the server with a fetch POST and saved in a JSON file with the time, and when you ask for a fortune, a fetch GET picks a random one and adds to its echo count. The page never reloads, it all happens with async fetch.

### What was super
It was fun watching it in class. Getting someone else's random confession as your "fortune" is such a good idea. You never know what you're going to get, and some of them are really sweet, like "I have a favourite tree I visit every month," and some are just silly, like "I kinda like the fart machine sound." I also loved the old-timey writing, it gives it a lot of personality.

That fart machine one is about my little fart noise maker, I swear. It makes the project even cooler when you can piece the dots together like that and figure out who wrote something, or who it's about. I know Jeany obviously had to write some of these, but it's still cool. The confessions are supposed to be anonymous, but the second you know the context, they kind of aren't.

It connects to the readings too. With Onuoha, you confess something thinking it's just between you and the Oracle, but it gets handed to strangers over and over (one of them has been echoed 43 times). Once it's collected, it's not yours anymore. And with Steyerl, it's basically apophenia: a random stranger's confession becomes your "fortune," and you still try to find meaning in it, like it was meant for you.

### What was not so super
Not much! It would be fun to see the fortune part grow a little, since right now you get the confession on its own. And the look could lean even more into the mystical side to match the medieval writing, because the writing is so fun.

### Suggestion
I think it could be cool if the Oracle read the confession and twisted it into a little prediction for you. The wall of confessions from the README sounded really fun too, and maybe the ratings could show which fortunes people found the most "accurate." Just ideas though! :P

---
