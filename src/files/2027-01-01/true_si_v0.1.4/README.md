# TRUE SI v0.1.4

| Feature | Version 0.1.3 — Object Neuron | Version 0.1.4 — Microchip Array Neuron |
| --- | --- | --- |
| **Neuron shape** | Labeled object `{ name, gate, inputA, inputB, output, synapses }` | 6-pin flat array `[name, gate, inputA, inputB, output, synapses]` |
| **Reading a pin** | `neuron.output` | `neuron[OUTPUT]` (`neuron[4]`) |
| **Synapse wire** | `{ target: bird, pin: 'A' }` | `[bird, INPUT_A]` (`[bird, 2]`) |
| **Writing across wire** | `if (wire.pin === 'A')` branch | Direct pin address: `targetNeuron[targetPin] = newOutput` |
| **Best for learning** | Reading labeled properties in the console | Thinking like a physical microchip / hardware pinout |
| **Brain lookup speed** | $O(1)$ direct synapse pointers | $O(1)$ direct synapse pointers |

---

// Dedicated to God the Father  
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027  
// https://github.com/ChristopherTopalian  
// https://github.com/ChristopherAndrewTopalian  
// https://sites.google.com/view/CollegeOfScripting  

