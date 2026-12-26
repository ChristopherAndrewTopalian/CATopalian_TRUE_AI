// makeInterface.js

function makeInterface()
{
    let theInput = ce('textarea');
    theInput.id = 'theInput';
    theInput.value = 'Birds fly south for the winter.';
    ba(theInput);

    //-//

    let processTextBtn = ce('button');
    processTextBtn.textContent = 'Enter';
    processTextBtn.onclick = function()
    {
        think();
    };
    ba(processTextBtn);

    //-//

    ba(ce('hr'));

    //-//

    let theOutput = ce('textarea');
    theOutput.id = 'theOutput';
    ba(theOutput);

    //-//

    ba(ce('hr'));

    //-//

    let theDiagram = ce('img');
    theDiagram.id = 'theDiagram';
    theDiagram.src = 'src/media/textures/CATopalian_TRUE_SI.png';
    theDiagram.style.width = '400px';
    ba(theDiagram);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

