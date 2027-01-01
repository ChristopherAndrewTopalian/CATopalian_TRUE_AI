// primaryLogicGates.js

// ======================
// TAUTOLOGY (node 001)
// ======================

// TAUTOLOGY (1111) "A equals B, OR A does not equal B" (always true)
function TAU(a, b)
{
    if ((a == b) || (a != b))
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
TAUTOLOGY
1111

A  B
0  0  =  1
0  1  =  1
1  0  =  1
1  1  =  1

Opposite: CONTRADICTION

Alternative Ways:
if ((a == 0 && b == 0) ||
    (a == 0 && b == 1) ||
    (a == 1 && b == 0) ||
    (a == 1 && b == 1))
*/

function N001(a, b)
{
    return TAU(a, b);
}

//****************//

// ======================
// CONTRADICTION (node 002)
// ======================

// CONTRADICTION (0000) "A equals B, AND A does not equal B" (never true)
function CON(a, b)
{
    if ((a == b) && (a != b))
    {
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
CONTRADICTION
0000

A B
0  0  =  0
0  1  =  0
1  0  =  0
1  1  =  0

Opposite: TAUTOLOGY

Alternative Ways:
if ((a == 0 && b == 0) ||
    (a == 0 && b == 1) ||
    (a == 1 && b == 0) ||
    (a == 1 && b == 1))
*/

function N002(a, b)
{
    return CON(a, b);
}

//****************//

// ======================
// XOR (node 003)
// ======================

function XOR(a, b)
{
    if (a != b)
    {
        // A True or B True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
XOR
0110

A B
0  0  =  0
0  1  =  1
1  0  =  1
1  1  =  0

Opposite: XNOR

Alternative Ways:
if ((a == 1 && b == 0) ||
    (a == 0 && b == 1))
*/

function N003(a, b)
{
    return XOR(a, b);
}

//****************//

// ======================
// XNOR (node 004)
// ======================

function XNOR(a, b)
{
    if (a == b)
    {
        // Both False or Both True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
XNOR
1001

A  B
0  0  =  1
0  1  =  0
1  0  =  0
1  1  =  1

Opposite: XOR

Alternative Ways:
if ((a == 0 && b == 0) ||
    (a == 1 && b == 1))
*/

function N004(a, b)
{
    return XNOR(a, b);
}

//****************//

// ======================
// AND (node 005)
// ======================

function AND(a, b)
{
    if (a == 1 && b == 1)
    {
        // Both True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
AND
0001

A  B
0  0  =  0
0  1  =  0
1  0  =  0
1  1  =  1

Opposite: NAND
*/

function N005(a, b)
{
    return AND(a, b);
}

//****************//

// ======================
// NAND (node 006)
// ======================

function NAND(a, b)
{
    if (a == 0 || b == 0)
    {
        // Both False or A True or B True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
NAND
1110

A  B
0  0  =  1
0  1  =  1
1  0  =  1
1  1  =  0

Opposite: AND
*/

function N006(a, b)
{
    return NAND(a, b);
}

//****************//

// ======================
// OR (node 007)
// ======================

function OR(a, b)
{
    if (a == 1 || b == 1)
    {
        // One or Both True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
OR
0111

A B
0  0  =  0
0  1  =  1
1  0  =  1
1  1  =  1

Opposite: NOR

Alternative Ways:
if (a || b)
*/

function N007(a, b)
{
    return OR(a, b);
}

//****************//

// ======================
// NOR (node 008)
// ======================

function NOR(a, b)
{
    if (a == 0 && b == 0)
    {
        // Both False
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
NOR
1000

A B
0  0  =  1
0  1  =  0
1  0  =  0
1  1  =  0

Opposite: OR

Alternate Ways:
if (!(a || b))
*/

function N008(a, b)
{
    return NOR(a, b);
}

//****************//

// ======================
// MATERIAL IMPLICATION (MI) (node 009)
// ======================

function MI(a, b)
{
    if (a == 0 || b == 1)
    {
        // Both False or B True or Both True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
MI
1101

A  B
0  0  =  1
0  1  =  1
1  0  =  0
1  1  =  1

Opposite: MNI
*/

function N009(a, b)
{
    return MI(a, b);
}

//****************//

// ======================
// MATERIAL NON IMPLICATION (MNI) (node 010)
// ======================

function MNI(a, b)
{
    if (a == 1 && b == 0)
    {
        // A True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
MNI
0010

A B
0  0  =  0
0  1  =  0
1  0  =  1
1  1  =  0

Opposite: MI
*/

function N010(a, b)
{
    return MNI(a, b);
}

//****************//

// ======================
// CONVERSE IMPLICATION (CI) (node 011)
// ======================

function CI(a, b)
{
    if (a == 1 || b == 0)
    {
        // Both False or A True or Both True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
CI
1011

A B
0  0  =  1
0  1  =  0
1  0  =  1
1  1  =  1

Opposite: CNI
*/

function N011(a, b)
{
    return CI(a, b);
}

//****************//

// ======================
// CONVERSE NON IMPLICATION (CNI) (node 012)
// ======================

function CNI(a, b)
{
    if (a == 0 && b == 1)
    {
        // B True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
CNI
0100

A B
0  0  =  0
0  1  =  1
1  0  =  0
1  1  =  0

Opposite: CI
*/

function N012(a, b)
{
    return CNI(a, b);
}

//****************//

// ======================
// LEFT PROJECTION (LP) (node 013)
// ======================

function LP(a, b)
{
    if (a == 1)
    {
        // A True or Both True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
LP
0011

A  B
0  0  =  0
0  1  =  0
1  0  =  1
1  1  =  1

Opposite: LC
*/

function N013(a, b)
{
    return LP(a, b);
}

//****************//

// ======================
// LEFT COMPLEMENTATION (LC) (node 014)
// ======================

function LC(a, b)
{
    if (a == 0)
    {
        // Both False or B True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
LC
1100

A B
0  0  =  1
0  1  =  1
1  0  =  0
1  1  =  0

Opposite: LP
*/

function N014(a, b)
{
    return LC(a, b);
}

//****************//

// ======================
// RIGHT PROJECTION (RP) (node 015)
// ======================

function RP(a, b)
{
    if (b == 1)
    {
        // B True or Both True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
RP
0101

A  B
0  0  =  0
0  1  =  1
1  0  =  0
1  1  =  1

Opposite: RC
*/

function N015(a, b)
{
    return RP(a, b);
}

//****************//

// ======================
// RIGHT COMPLEMENTATION (RC) (node 016)
// ======================

function RC(a, b)
{
    if (b == 0)
    {
        // Both False or A True
        return 1;
    }
    else
    {
        return 0;
    }
}

/*
RC
1010

A B
0  0  =  1
0  1  =  0
1  0  =  1
1  1  =  0

Opposite: RP
*/

function N016(a, b)
{
    return RC(a, b);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

