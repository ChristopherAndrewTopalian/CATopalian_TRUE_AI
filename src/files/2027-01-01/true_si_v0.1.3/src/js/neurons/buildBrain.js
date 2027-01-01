// buildBrain.js

// Layer 1: Sensory Neurons
let feathers;
let beak;
let redBreast;
let worm;

// Layer 2 & 3: Concept & Conclusion Neurons
let bird;
let robin;
let otherBird;
let robinHunting;

function buildBrain()
{
    allNeurons = [];
    sensoryMap.clear();

    // --- CREATE SENSORY NEURONS ---
    feathers = createNeuron('feathers', OR);
    beak = createNeuron('beak', OR);
    redBreast = createNeuron('redBreast', OR);
    worm = createNeuron('worm', OR);

    // --- CREATE CONCEPT NEURONS ---
    bird = createNeuron('bird',         AND); // feathers AND beak
    robin = createNeuron('robin',        AND); // bird AND redBreast
    otherBird = createNeuron('otherBird',    MNI); // bird (1) AND NOT redBreast (0)
    robinHunting = createNeuron('robinHunting', AND); // robin AND worm

    // --- WIRE THE SYNAPSES ---
    connect(feathers, bird, 'A');
    connect(beak, bird, 'B');

    connect(bird, robin, 'A');
    connect(redBreast, robin, 'B');

    connect(bird, otherBird, 'A');
    connect(redBreast, otherBird, 'B');

    connect(robin, robinHunting, 'A');
    connect(worm, robinHunting, 'B');

    // --- REGISTER ENGLISH WORDS AT THE SENSORY FRONT DOOR ---
    registerSense('feathers', feathers);
    registerSense('feather', feathers);

    registerSense('beak', beak);
    registerSense('beaks', beak);

    registerSense('red', redBreast);
    registerSense('redbreast', redBreast);

    registerSense('worm', worm);
    registerSense('worms', worm);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

