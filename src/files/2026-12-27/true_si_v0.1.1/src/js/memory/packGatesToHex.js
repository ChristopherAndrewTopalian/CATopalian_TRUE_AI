// packGatesToHex.js

function packGatesToHex(a, b)
{
    let bits = 0;

    bits = (bits << 1) | N001(a, b);
    bits = (bits << 1) | N002(a, b);
    bits = (bits << 1) | N003(a, b);
    bits = (bits << 1) | N004(a, b);
    bits = (bits << 1) | N005(a, b);
    bits = (bits << 1) | N006(a, b);
    bits = (bits << 1) | N007(a, b);
    bits = (bits << 1) | N008(a, b);
    bits = (bits << 1) | N009(a, b);
    bits = (bits << 1) | N010(a, b);
    bits = (bits << 1) | N011(a, b);
    bits = (bits << 1) | N012(a, b);
    bits = (bits << 1) | N013(a, b);
    bits = (bits << 1) | N014(a, b);
    bits = (bits << 1) | N015(a, b);
    bits = (bits << 1) | N016(a, b);

    let result = bits.toString(16).toUpperCase().padStart(4, '0');
    return result;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

