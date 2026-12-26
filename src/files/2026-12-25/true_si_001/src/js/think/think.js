// think.js

function isRelatedToConcept(whichWord, conceptList)
{
    for (let i = 0; i < conceptList.length; i++)
    {
        let concept = conceptList[i];

        if (concept.actions && concept.actions.indexOf(whichWord) !== -1)
        {
            return 1;
        }

        if (concept.associations && concept.associations.indexOf(whichWord) !== -1)
        {
            return 1;
        }
    }

    return 0;
}

function think()
{
    if (ge('theInput').value === '')
    {
        return;
    }

    // Clear previous output
    ge('theOutput').value = '';

    // STEP 1: Tokenize the input sentence
    currentThought = tokenizeInput();

    // STEP 2: Find all known concepts in the sentence first
    let activeConcepts = [];

    for (let i = 0; i < currentThought.length; i++)
    {
        let match = findInMemory(currentThought[i]);

        if (match !== null)
        {
            activeConcepts.push(match);
        }
    }

    // STEP 3: Evaluate every word through the 16 logic gates and pack to Hex
    for (let x = 0; x < currentThought.length; x++)
    {
        let word = currentThought[x];
        let match = findInMemory(word);

        let a = (match !== null) ? 1 : 0;
        let b = isRelatedToConcept(word, activeConcepts);

        let hexState = packGatesToHex(a, b);

        let report = word + " | A=" + a + " B=" + b + " | HEX: 0x" + hexState;

        if (match !== null)
        {
            report += " (Concept: " + match.keyword + ")";
        }
        else if (b === 1)
        {
            report += " (Related Action/Association)";
        }

        console.log(report);
        ge('theOutput').value += report + '\n';
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

