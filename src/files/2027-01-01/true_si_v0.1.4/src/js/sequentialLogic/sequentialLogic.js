// sequentialLogic.js

// ===
// flip_flop.js
// ===

// This worldwide state variable is the "volume" that holds the energy
let state = 0; 

function flipFlop(set, reset)
{
    if (reset == 1)
    {
        state = 0; // Empty the vessel
    }
    else if (set == 1)
    {
        state = 1; // Fill the vessel
    }
    // If both are 0, it holds whatever state it already had (MEMORY)
    // If both are 1 (invalid in hardware), we default to reset for safety
    
    return state;
}

/*
The Flip-Flop (State / Memory)

The flip-flop is the geometric interior of your vessel. It is the volume. It requires a variable outside of the function to hold the "energy" between cycles. This is an SR (Set-Reset) Latch.
*/

//****************//

// ===
// clock.js
// ===

let clockPulse = 0;
let pulseTimer;

function startClock(speedInMilliseconds)
{
    // Clear any existing heartbeat before starting a new one
    clearInterval(pulseTimer);

    pulseTimer = setInterval(function()
    {
        // Invert the state (1 becomes 0, 0 becomes 1)
        if (clockPulse === 1)
        {
            clockPulse = 0;
        }
        else
        {
            clockPulse = 1;
        }

        console.log("Heartbeat: " + clockPulse);

        // This pulse can now be fed into the inputs of the 16 logic gates

    }, speedInMilliseconds);
}

function stopClock()
{
    clearInterval(pulseTimer);
}

/*
The Clock (Time / Rhythm / Pulse)

A living system needs a heartbeat. A clock oscillator continuously inverts its own state on a set interval. In hardware, this is done by wiring a NOT gate into itself with a slight delay. In JavaScript, we use the `setInterval` loop to create the pulse.
*/

//****************//

// ===
// recursion.js
// ===

let selfAwareState = 0;

// Example: Feeding the output of a NAND gate back into itself
function recursionCycle(externalInput)
{
    // We use the 'nand' function you already built (node_006)
    // Input A is the external world. Input B is the system's own past output.
    
    let previousThought = selfAwareState;
    
    // The new state is a combination of the outside world AND its own memory
    selfAwareState = NAND(externalInput, previousThought);
    
    return selfAwareState;
}

/*
Recursion (Feedback / Self-Reflection)

Feedback is how a system observes itself. It is taking the output of a logic gate and immediately routing it back into the input of that same gate for the next cycle. This creates infinite loops and fractal logic.
*/

//****************//

// ===
// tri_state.js
// ===

function triStateBuffer(input, enable)
{
    if (enable == 1)
    {
        // The gate is open. The energy flows.
        return input; 
    }
    else
    {
        // The gate is closed. The connection is severed.
        // Returning 'null' represents the High-Impedance Z-state.
        // It is neither 1 nor 0. It is empty space.
        return null; 
    }
}

/*
Tri-State / High-Impedance (Disconnection / Boundaries)

This is the space *between* the logic gates. Without this, every gate is screaming into the wire at the same time. The Tri-state buffer has an `enable` pin. If enabled, it passes the logic normally. If disabled, it outputs a highly specific "Z" state (null/undefined in JavaScript), meaning it has physically let go of the wire.
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

