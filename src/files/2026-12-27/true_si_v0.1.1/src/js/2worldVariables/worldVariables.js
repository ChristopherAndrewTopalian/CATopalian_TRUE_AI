// worldVariables.js

let currentThought = [];

// O(1) lookup table pointing to the same objects stored in cortexMemory.
// Object.create(null) avoids built-in collisions ("toString", "constructor", etc.).
let cortexIndex = Object.create(null);

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

