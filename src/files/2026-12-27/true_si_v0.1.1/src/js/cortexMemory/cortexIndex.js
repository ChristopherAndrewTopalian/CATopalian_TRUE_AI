// cortexIndex.js

function indexOneKey(whichKey, whichConcept)
{
    let cleanKey = whichKey.toLowerCase();

    // Keep first chronological match (matches original findInMemory behavior).
    // Remove this if-check if you ever want newer timeline entries to win.
    if (cortexIndex[cleanKey] === undefined)
    {
        cortexIndex[cleanKey] = whichConcept;
    }
}

function addConceptToIndex(whichConcept)
{
    if (whichConcept.keyword)
    {
        indexOneKey(whichConcept.keyword, whichConcept);
    }

    if (whichConcept.aliases)
    {
        for (let j = 0; j < whichConcept.aliases.length; j++)
        {
            indexOneKey(whichConcept.aliases[j], whichConcept);
        }
    }
}

// Call once at startup (builds the index from the timeline array)
function buildCortexIndex()
{
    cortexIndex = Object.create(null);

    for (let i = 0; i < cortexMemory.length; i++)
    {
        addConceptToIndex(cortexMemory[i]);
    }
}

// Use whenever appending a brand-new concept at runtime (keeps both in sync)
function addConcept(newConcept)
{
    cortexMemory.push(newConcept);
    addConceptToIndex(newConcept);

    let result = cortexMemory.length - 1;
    return result;
}

// O(1) lookup—no loop required
function findInMemory(whichWord)
{
    let cleanWord = whichWord.toLowerCase();
    let found = cortexIndex[cleanWord];

    if (found === undefined)
    {
        return null;
    }

    return found;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

