// shortcuts.js

function ge(whichId)
{
    let result = document.getElementById(whichId);
    return result;
}

function ce(whichType)
{
    let result = document.createElement(whichType);
    return result;
}

function ba(whichElement)
{
    document.body.append(whichElement);
}

let cl = console.log.bind(console);

function qsa(whichTypeOrClass)
{
    let result = document.querySelectorAll(whichTypeOrClass);

    return result;
}

function ct(whichText)
{
    let result = document.createTextNode(whichText);
    return result;
}

function gr(whichId)
{
    let result =  ge(whichId).getBoundingClientRect();
    return result;
}

function fibn(whichArray, whichName)
{
    for (let i = 0; i < whichArray.length; i++)
    {
        if (whichArray[i].keyword === whichName)
        {
            return i;
        }
    }
    return -1;
}

function fi(whichName)
{
    for (let i = 0; i < cortexMemory.length; i++)
    {
        if (cortexMemory[i].keyword === whichName)
        {
            return i;
        }
    }
    return -1;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

