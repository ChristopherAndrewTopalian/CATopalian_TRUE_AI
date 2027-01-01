// tokenizeInput.js

function tokenizeInput()
{
    let rawText = ge('theInput').value;

    // Lowercase and replace punctuation with spaces
    let cleanText = rawText.toLowerCase().replace(/[^a-z0-9'\s-]/g, ' ');

    let rawWords = cleanText.split(/\s+/);
    let words = [];

    for (let i = 0; i < rawWords.length; i++)
    {
        if (rawWords[i] !== '')
        {
            words.push(rawWords[i]);
        }
    }

    return words;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

