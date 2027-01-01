// think.js

function think()
{
    if (ge('theInput').value === '')
    {
        ge('theOutput').value = '';
        return;
    }

    // STEP 1: Start from a quiet brain
    resetBrain();

    // STEP 2: Break the input sentence into clean lowercase words
    currentThought = tokenizeInput();

    // STEP 3: Stimulate any sensory neuron matching a word
    for (let i = 0; i < currentThought.length; i++)
    {
        let word = currentThought[i];
        let sensoryNeuron = sensoryMap.get(word);

        if (sensoryNeuron !== undefined)
        {
            sense(sensoryNeuron, 1);
        }
    }

    // STEP 4: Build the readable report for the interface
    let outputText = '--- SIGNAL CASCADE ---\n';

    if (thoughtLog.length === 0)
    {
        outputText += '(no sensory neurons triggered)\n';
    }
    else
    {
        for (let i = 0; i < thoughtLog.length; i++)
        {
            outputText += thoughtLog[i] + '\n';
        }
    }

    outputText += '\n--- ACTIVE THOUGHT (ON = 1) ---\n';

    let activeCount = 0;

    for (let i = 0; i < allNeurons.length; i++)
    {
        if (allNeurons[i][OUTPUT] === 1)
        {
            outputText += '* ' + allNeurons[i][NAME] + '\n';
            activeCount = activeCount + 1;
        }
    }

    if (activeCount === 0)
    {
        outputText += '(none)\n';
    }

    // Single DOM write
    ge('theOutput').value = outputText;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

