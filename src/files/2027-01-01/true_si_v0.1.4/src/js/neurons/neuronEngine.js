// neuronEngine.js

// 1. CREATE ONE NEURON CHIP (Microchip Array Paradigm)
// Layout: [0: name, 1: gate, 2: inputA, 3: inputB, 4: output, 5: synapses]
function createNeuron(whichName, whichGate)
{
    let neuron = [whichName, whichGate, 0, 0, 0, []];

    allNeurons.push(neuron);

    return neuron;
}

// 2. CONNECT ONE SYNAPSE WIRE (fromNeuron output -> toNeuron INPUT_A or INPUT_B)
// Layout: [0: targetNeuron, 1: targetPin]
function connect(fromNeuron, toNeuron, whichPin)
{
    let wire = [toNeuron, whichPin];

    fromNeuron[SYNAPSES].push(wire);
}

// 3. ATTACH AN ENGLISH WORD TO A SENSORY NEURON (Front Door)
function registerSense(whichWord, whichNeuron)
{
    let cleanWord = whichWord.toLowerCase();
    sensoryMap.set(cleanWord, whichNeuron);
}

// 4. FIRE A NEURON CHIP AND CASCADE ELECTRICITY DOWN ITS SYNAPSES
function fireNeuron(neuron)
{
    let previousOutput = neuron[OUTPUT];
    let gateFn = neuron[GATE];
    let newOutput = gateFn(neuron[INPUT_A], neuron[INPUT_B]);

    neuron[OUTPUT] = newOutput;

    // Only ripple forward when this neuron's state actually changed
    if (newOutput !== previousOutput)
    {
        let hexState = packGatesToHex(neuron[INPUT_A], neuron[INPUT_B]);
        let status = '[OFF]';

        if (newOutput === 1)
        {
            status = '[ON] ';
        }

        let line =
            status + ' ' + neuron[NAME] +
            ' (' + gateFn.name + ' ' + neuron[INPUT_A] + ',' + neuron[INPUT_B] + ')' +
            ' | 0x' + hexState;

        thoughtLog.push(line);
        cl(line);

        let wires = neuron[SYNAPSES];

        for (let i = 0; i < wires.length; i++)
        {
            let targetNeuron = wires[i][WIRE_TARGET];
            let targetPin    = wires[i][WIRE_PIN];

            // Direct pin write: plugs newOutput straight into Pin 2 (INPUT_A) or Pin 3 (INPUT_B)
            targetNeuron[targetPin] = newOutput;

            // Signal travels straight across the synapse to the next neuron
            fireNeuron(targetNeuron);
        }
    }
}

// 5. STIMULATE A SENSORY NEURON FROM THE OUTSIDE WORLD (1 or 0)
function sense(neuron, signal)
{
    neuron[INPUT_A] = signal;
    fireNeuron(neuron);
}

// 6. QUIET ALL NEURON CHIPS BACK TO 0 BEFORE A NEW SENTENCE
function resetBrain()
{
    for (let i = 0; i < allNeurons.length; i++)
    {
        allNeurons[i][INPUT_A] = 0;
        allNeurons[i][INPUT_B] = 0;
        allNeurons[i][OUTPUT]  = 0;
    }

    thoughtLog = [];
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

