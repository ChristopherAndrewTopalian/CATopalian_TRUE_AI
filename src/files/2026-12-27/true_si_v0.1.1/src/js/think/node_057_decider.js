// node_057_decider.js

function node_057_decider(word, match, isRelated, prevState, enable)
{
    // Tri-state gate: when disabled (0), disconnect and return null
    let gateActive = triStateBuffer(1, enable);

    if (gateActive === null)
    {
        return null;
    }

    let a = (match !== null) ? 1 : 0;
    let b = (isRelated === 1) ? 1 : 0;
    let hit = (a === 1 || b === 1) ? 1 : 0;

    // Layer 1: raw 16-gate hex state for this word alone
    let wordHex = packGatesToHex(a, b);

    // Layer 2: 16-gate hex state combining current hit with previous latch memory
    let contextHex = packGatesToHex(hit, prevState);

    let nextState = prevState;
    let note = 'No active context';

    if (a === 1)
    {
        // Known concept turns the SR latch ON
        nextState = flipFlop(1, 0);
        note = 'Concept: ' + match.keyword + ' | Latch SET';
    }
    else if (b === 1)
    {
        // Related action/association holds the latch where it is
        nextState = flipFlop(0, 0);
        note = 'Related Action/Association | Latch HELD';
    }
    else if (prevState === 1)
    {
        // Follow-up word stays inside the active concept's context
        nextState = flipFlop(0, 0);
        note = 'In active context | Latch HELD';
    }

    let result = {
        word: word,
        a: a,
        b: b,
        hit: hit,
        prevState: prevState,
        nextState: nextState,
        wordHex: wordHex,
        contextHex: contextHex,
        note: note
    };

    return result;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

