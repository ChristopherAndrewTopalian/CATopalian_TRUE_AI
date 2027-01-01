// makeInterface.js

function makePresetButton(parentContainer, labelText, sentenceText)
{
    let btn = ce('button');
    btn.textContent = labelText;
    btn.onclick = function()
    {
        ge('theInput').value = sentenceText;
        think();
    };
    parentContainer.append(btn);
}

function makeInterface()
{
    let mainContainer = ce('div');
    mainContainer.id = 'mainContainer';
    mainContainer.style.display = 'flex';
    mainContainer.style.flexDirection = 'row';
    ba(mainContainer);

    let leftContainer = ce('div');
    leftContainer.id = 'leftContainer';
    leftContainer.style.display = 'flex';
    leftContainer.style.flexDirection = 'column';
    mainContainer.append(leftContainer);

    let rightContainer = ce('div');
    rightContainer.id = 'rightContainer';
    rightContainer.style.display = 'flex';
    rightContainer.style.flexDirection = 'column';
    mainContainer.append(rightContainer);

    let theInput = ce('textarea');
    theInput.id = 'theInput';
    theInput.value = 'feathers beak red worm';
    leftContainer.append(theInput);

    //-//

    let processTextBtn = ce('button');
    processTextBtn.textContent = 'Enter';
    processTextBtn.onclick = function()
    {
        think();
    };
    leftContainer.append(processTextBtn);

    //-//

    let presetRow = ce('div');
    presetRow.style.display = 'flex';
    presetRow.style.flexDirection = 'row';
    presetRow.style.flexWrap = 'wrap';
    leftContainer.append(presetRow);

    makePresetButton(presetRow, 'Bird',      'feathers beak');
    makePresetButton(presetRow, 'Robin',     'feathers beak red');
    makePresetButton(presetRow, 'Hunting',   'feathers beak red worm');
    makePresetButton(presetRow, 'Worm Only', 'worm');

    //-//

    leftContainer.append(ce('hr'));

    //-//

    let theOutput = ce('textarea');
    theOutput.id = 'theOutput';
    leftContainer.append(theOutput);

    //-//

    leftContainer.append(ce('hr'));

    //-//

    let theDiagram = ce('img');
    theDiagram.id = 'theDiagram';
    theDiagram.src = 'src/media/textures/CATopalian_TRUE_SI.png';
    theDiagram.style.width = '400px';
    rightContainer.append(theDiagram);

    //-//

    rightContainer.append(ce('hr'));

    //-//

    let theNumberedDiagram = ce('img');
    theNumberedDiagram.id = 'theNumberedDiagram';
    theNumberedDiagram.src = 'src/media/textures/CATopalian_TRUE_SI_Numbered.png';
    theNumberedDiagram.style.width = '400px';
    rightContainer.append(theNumberedDiagram);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2027
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

