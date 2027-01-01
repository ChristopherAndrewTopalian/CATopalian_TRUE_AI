// think.js

function buildRelatedTable(conceptList)
{
    let table = new Set();

    for (let i = 0; i < conceptList.length; i++)
    {
        let concept = conceptList[i];

        if (concept.actions)
        {
            for (let j = 0; j < concept.actions.length; j++)
            {
                table.add(concept.actions[j].toLowerCase());
            }
        }

        if (concept.associations)
        {
            for (let j = 0; j < concept.associations.length; j++)
            {
                table.add(concept.associations[j].toLowerCase());
            }
        }
    }

    return table;
}

function think()
{
    if (ge('theInput').value === '')
    {
        ge('theOutput').value = '';
        return;
    }

    // STEP 1: Tokenize the input sentence
    currentThought = tokenizeInput();

    // STEP 2: Collect unique known concepts via O(1) Map lookup
    let activeConcepts = [];
    let seenKeywords = new Set();

    for (let i = 0; i < currentThought.length; i++)
    {
        let match = findInMemory(currentThought[i]);

        if (match !== null && seenKeywords.has(match.keyword) === false)
        {
            seenKeywords.add(match.keyword);
            activeConcepts.push(match);
        }
    }

    // Pre-build O(1) lookup set for actions and associations of active concepts
    let relatedTable = buildRelatedTable(activeConcepts);

    // Reset the SR latch cleanly at the start of every run
    let currentLatch = flipFlop(0, 1);

    let outputText = '';

    // STEP 3: Route every word through Node 57 (two-layer 16-gate + latch)
    for (let x = 0; x < currentThought.length; x++)
    {
        let word = currentThought[x];
        let match = findInMemory(word);

        let isRelated = 0;

        if (relatedTable.has(word))
        {
            isRelated = 1;
        }
        else
        {
            isRelated = 0;
        }

        let decision = node_057_decider(word, match, isRelated, currentLatch, 1);

        if (decision === null)
        {
            continue;
        }

        currentLatch = decision.nextState;

        let report =
            decision.word +
            ' | A=' + decision.a + ' B=' + decision.b +
            ' | LATCH ' + decision.prevState + '->' + decision.nextState +
            ' | WORD: 0x' + decision.wordHex +
            ' | CTX: 0x' + decision.contextHex +
            ' | ' + decision.note;

        console.log(report);
        outputText += report + '\n';
    }

    // Single DOM write after the loop finishes
    ge('theOutput').value = outputText;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

