// tokenizeInput.js

function tokenizeInput()
{
    let rawText = ge('theInput').value;

    // Make everything lowercase and remove basic punctuation
    let cleanText = rawText.toLowerCase().replace(/[.,!?]/g, '');

    // Split into an array of words
    let words = cleanText.split(' ');

    return words;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

