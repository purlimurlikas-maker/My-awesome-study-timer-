import Timer from "./Timer.js";

new Timer(
    document.querySelector (".timer")
);

const subjects = {
  math: {
    theme: "math",
    quotes: [
        "'We will always have STEM with us. Some things will drop out of the public eye and will go away, but there will always be science, engineering, and technology. And there will always, always be mathematics.' — Katherine Johnson", 
        "'The beauty of mathematics only shows itself to more patient followers.' — Maryam Mirzakhani",
        "'What is mathematics? It is only a systematic effort of solving puzzles posed by nature.'— Shakuntala Devi",
        "Math gives us hope that every problem has a solution.",
        "Math will start mathing soon, trusttttt.",
        "Cook math or it'll cook you.",
        "You didn't wake up to be average.",
        "Study until you're excited for the test.",
        "Study to mog with all your maths knowledge.",
    ]
  },
  physics: {
    theme: "physics",
    quotes: [
        "Brave souls study physics.",
        "Relax diva, you're going to be a physicist.",
        "Physics is the poetry of the Universe.",
    ]
  },

  chemistry: {
    theme: "chemistry",
    quotes: [
        "Impossible only means that you haven't found the solution yet.", 
        "Think like a proton.",
    ]
  },

  biology: {
    theme: "biology",
    quotes: [
        "No matter how hard biology gets, do not get discouraged and stop learning, because then it would be BYEology...", 
        "A little more to go!!"
    ]
  },

  geography: {
    theme: "geography",
    quotes: [
        "Without geography, you're nowhere...", 
        "Geography students don't have an attitude.. they have altitude, longitude, latitude, and magnitude.",
    ]
  },

  literature: {
    theme: "literature",
    quotes: [
        "'The most dangerous form of blindness is believing that your perspective is the only reality.' - Friedrich Nietzsche", 
        "'The worst enemy to creativity is self-doubt.' - Sylvia Plath",
        "'The deepest form of slavery is the hunger for being understood' - Fyodor Dostoevsky",
    ]
  },

  history: {
    theme: "history",
    quotes: [
      "'The more you know about the past, the better prepared you are for the future.' - Theodore Roosevelt", 
      "History is not only something we remember. It is something we continue.",
      "I can't forget my history is HER-story. - Beyoncé",
      "History is not about memorizing - it's about wondering.",
      "No. - Rosa Parks",
    ]
  },

  native: {
    theme: "native",
    quotes: [
      "Confidence is my native language.", 
      "Speaking your native language is aura."
    ]
  },

  foreign: {
    theme: "foreign",
    quotes: [
      "'The more languages you have, the more worlds you belong to.' - Marta Dziurosz",
      "'The limits of my language means the limits of my world.' - Ludwiig Wittgenstein",
      "Language is the dress of thought.",
      "To have another language is to posess a second soul.",
      "Learning a language doesn't open a door, it opens your mind.",
    ]
  },

   music: {
    theme: "music",
    quotes: [
      "Music truly touches your soul.", 
      "'Music gives a soul to the universe, wings to the mind, flight to the imagination, and life to everything.' - Plato",
      "Music isn't heard - it's felt, like colour on the canvas of the soul.",
      "It's more than music.",
    ]
  },

  science: {
    theme: "science",
    quotes: [
      "'Science is not about knowing everything; it is about never stopping the question of why.' - Richard Feynman ",
      "'Curiosity is the core of science.' - Dr. Leslie Brown",
      "'Be less curious about people and more curious about ideas.' - Marie Curie",
    ]
  },

  astronomy: {
    theme: "astronomy",
    quotes: [
      "Reach for the stars.", 
      "The more I learn about space, the smaller I feel.",
      "'Astronomy compels the soul to look upwards and leads us from this world to another.' - Plato",
      "You are star dust.",
      "Sky isn't the limit, because footsteps are on the moon.",
    ]
  },

  psychology: {
    theme: "psychology",
    quotes: [
      "Your greatest weapon is your mind.", 
      "'The mind is beautiful because of the paradox. It uses itself to understand itself.' - Adam Elenbaas",
      "Your brain repeats what you repeatedly feed it.",
    ]
  },

  philosophy: {
    theme: "philosophy",
    quotes: [
      "'The only true wisdom is in knowing you know nothing.' - Socrates", 
      "'The fears we don't face become our limits' - Robin Sharma",
      "'Don't climb mountains so the world can see you, climb mountains so you can see the world.' - Epictetus",
      "'I think, therefore I am.' - René Descartes",
      "The eyes are useless when the mind is blind.",
    ]
  },

  religiousstudies: {
    theme: "religiousstudies",
    quotes: [
      "Learn your religion. Do not inherit it.",
      "Stay faithful, and keep studying.",
    ]
  },

  socialstudies: {
    theme: "socialstudies",
    quotes: [
      "Education is your passport to a world of possibilities.", 
      "Education is a privilege.",
    ]
  },

  computerscience: {
    theme: "computerscience",
    quotes: [
      "Am I testing my code or is it testing me?", 
      "Declare variables, not war.",
      "https://i.pinimg.com/1200x/f9/5a/c8/f95ac8a709e6a133b24f0254c016157b.jpg",
  ]
  },
  };