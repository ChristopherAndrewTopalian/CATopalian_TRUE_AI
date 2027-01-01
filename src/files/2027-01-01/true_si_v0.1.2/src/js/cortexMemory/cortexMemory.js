// cortexMemory.js

// ONE timeline + O(1) lookup table. Insertion order is preserved automatically.

let cortexMemory = new Map([
    ["bird", {
        keyword: "bird",
        root: ["animal", "vertebrates"],
        category: ["animal", "life", "ave", "creature", "being", "vertebrate"],
        types: ["blackbird", "blue jay", "bluebird", "canary", "chicken", "crane", "crow", "eagle", "falcon", "hawk", "hummingbird", "Owl", "parrot", "pelican", "penguin", "robin", "sparrow", "starling", "stork", "swan", "turkey", "woodpecker"],
        attributes: ["feathers", "beak", "hollow bones"],
        sound: ["chirp", "squawk"],
        tactile: ["soft feathers", "smooth feathers", "hard beak"],
        actions: ["walk", "hop", "fly", "chirp", "squawk", "build nest", "mate", "hunt worms", "eat worms", "feed offspring", "migrate"],
        associations: ["sky", "tree", "worms", "grass", "chirping", "flying thing"]
    }],

    // Direct synapse wires pointing to "bird"
    ["birds",  "bird"],
    ["birdie", "bird"],

    ["robin", {
        keyword: "robin",
        root: ["bird"],
        related: ["worm", "spring", "morning"],
        colors: ["warm rust", "reddish-orange breast", "grayish-brown back", "dark head", "dark tail"],
        attributes: ["red breast", "fragile talons", "skittish", "beautiful song"],
        actions: ["hop", "hunt worms", "eat worms", "fly", "land", "take off quickly"],
        associations: ["spring", "morning", "worm", "bird", "tree"]
    }],

    ["robins", "robin"],

    ["worm", {
        keyword: "worm",
        root: ["invertebrate", "animal"],
        category: ["invertebrate"],
        related: ["robin", "dirt", "rain"],
        attributes: ["soft", "blind", "live in dirt"],
        associations: ["dirt", "robin", "rain"]
    }],

    ["worms", "worm"]
]);

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

