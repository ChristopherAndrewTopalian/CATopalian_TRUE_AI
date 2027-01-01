// findInMemory.js

// Instant O(1) lookup. If the word is a wire (like "birds" -> "bird"), follow it once.

function findInMemory(whichWord)
{
    let cleanWord = whichWord.toLowerCase();
    let item = cortexMemory.get(cleanWord);

    if (typeof item === "string")
    {
        item = cortexMemory.get(item);
    }

    if (item === undefined)
    {
        return null;
    }

    return item;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

