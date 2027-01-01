// neuronEngine.js

// 1. CREATE ONE NEURON (Object Paradigm)
function createNeuron(whichName, whichGate)
{
    let neuron = {
        name: whichName,
        gate: whichGate,
        inputA: 0,
        inputB: 0,
        output: 0,
        synapses: []
    };

    allNeurons.push(neuron);

    return neuron;
}

// 2. CONNECT ONE SYNAPSE WIRE (fromNeuron output -> toNeuron pin A or B)
function connect(fromNeuron, toNeuron, whichPin)
{
    fromNeuron.synapses.push({
        target: toNeuron,
        pin: whichPin
    });
}

// 3. ATTACH AN ENGLISH WORD TO A SENSORY NEURON (Front Door)
function registerSense(whichWord, whichNeuron)
{
    let cleanWord = whichWord.toLowerCase();
    sensoryMap.set(cleanWord, whichNeuron);
}

// 4. FIRE A NEURON AND CASCADE ELECTRICITY DOWN ITS SYNAPSES
function fireNeuron(neuron)
{
    let previousOutput = neuron.output;
    let newOutput = neuron.gate(neuron.inputA, neuron.inputB);

    neuron.output = newOutput;

    // Only ripple forward when this neuron's state actually changed
    if (newOutput !== previousOutput)
    {
        let hexState = packGatesToHex(neuron.inputA, neuron.inputB);
        let status = '[OFF]';

        if (newOutput === 1)
        {
            status = '[ON] ';
        }

        let line =
            status + ' ' + neuron.name +
            ' (' + neuron.gate.name + ' ' + neuron.inputA + ',' + neuron.inputB + ')' +
            ' | 0x' + hexState;

        thoughtLog.push(line);
        cl(line);

        for (let i = 0; i < neuron.synapses.length; i++)
        {
            let wire = neuron.synapses[i];

            if (wire.pin === 'A')
            {
                wire.target.inputA = newOutput;
            }
            else
            {
                wire.target.inputB = newOutput;
            }

            // Signal travels straight across the synapse to the next neuron
            fireNeuron(wire.target);
        }
    }
}

// 5. STIMULATE A SENSORY NEURON FROM THE OUTSIDE WORLD (1 or 0)
function sense(neuron, signal)
{
    neuron.inputA = signal;
    fireNeuron(neuron);
}

// 6. QUIET ALL NEURONS BACK TO 0 BEFORE A NEW SENTENCE
function resetBrain()
{
    for (let i = 0; i < allNeurons.length; i++)
    {
        allNeurons[i].inputA = 0;
        allNeurons[i].inputB = 0;
        allNeurons[i].output = 0;
    }

    thoughtLog = [];
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

