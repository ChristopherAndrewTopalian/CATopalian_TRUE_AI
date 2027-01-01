// worldVariables.js

// Microchip Pin Map (slot positions inside every neuron array)
let NAME     = 0;
let GATE     = 1;
let INPUT_A  = 2;
let INPUT_B  = 3;
let OUTPUT   = 4;
let SYNAPSES = 5;

// Wire Pin Map (slot positions inside every synapse wire array)
let WIRE_TARGET = 0;
let WIRE_PIN    = 1;

// Words tokenized from the input box
let currentThought = [];

// Every neuron chip in the brain
let allNeurons = [];

// Front-door O(1) map connecting typed English words to sensory neurons
let sensoryMap = new Map();

// Step-by-step record of every neuron that fired during the current thought
let thoughtLog = [];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

