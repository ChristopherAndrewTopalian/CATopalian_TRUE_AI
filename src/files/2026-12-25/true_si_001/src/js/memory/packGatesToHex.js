// packGatesToHex.js

function packGatesToHex(a, b)
{
    let bits = "";

    bits += N001(a, b);
    bits += N002(a, b);
    bits += N003(a, b);
    bits += N004(a, b);
    bits += N005(a, b);
    bits += N006(a, b);
    bits += N007(a, b);
    bits += N008(a, b);
    bits += N009(a, b);
    bits += N010(a, b);
    bits += N011(a, b);
    bits += N012(a, b);
    bits += N013(a, b);
    bits += N014(a, b);
    bits += N015(a, b);
    bits += N016(a, b);

    // Convert the 16-bit binary string into a 4-character Hex string
    let hexValue = parseInt(bits, 2).toString(16).toUpperCase().padStart(4, '0');

    return hexValue;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

