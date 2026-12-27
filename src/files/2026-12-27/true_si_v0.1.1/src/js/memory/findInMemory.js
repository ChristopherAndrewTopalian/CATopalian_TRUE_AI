// findInMemory.js

// NOT USED
function findInMemory(whichWord)
{
    for (let i = 0; i < cortexMemory.length; i++)
    {
        let concept = cortexMemory[i];

        // Check the main keyword
        if (concept.keyword === whichWord)
        {
            return concept;
        }

        // Check the aliases array (e.g., "birds", "birdie")
        if (concept.aliases)
        {
            for (let j = 0; j < concept.aliases.length; j++)
            {
                if (concept.aliases[j] === whichWord)
                {
                    return concept;
                }
            }
        }
    }

    // If we searched everything and found nothing
    return null;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

