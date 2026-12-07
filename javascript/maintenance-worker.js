// maintenance worker branch

import { ShipRoom } from './game-state.js';
import { playerSettings } from './game-state.js';

// ghost reference
let ghost = document.getElementById("ghost");
// next button reference
let nextBTN = document.getElementById("next");

// dialog tree - all arrays with dialogue
let introPrompt = new Array("I've possessed the maintenance worker. I wonder if there's something I can fix?",
    "That panel over there looks likes it's broken, could that be what's causing the ship to crash?",
    "There is also a door leading into the hallway, maybe there's a bigger issue out there.",
    "Or maybe I could talk to the other maintenance worker over there to get a clue");
let panelPrompt = new Array("Okay, let's take a look at this panel",
    "Oh, I think I get it, these symbols are supposed to match, but it looks like they got misaligned",
    "I just need to realign them");
let leavePrompt = new Array("Alright, I've entered the corridor",
    "Oh, the lightbulb ahead looks likes it's broken",
    "It's pretty close to the main control room and could be causing some issues");
let talkPrompt = new Array("I talk to another Maintenance Worker",
    "Have you heard about what's causing the ship to crash?",
    "Worker: It's something in the main control room",
    "Worker: I heard there's a critical failure that needs fixing",
    "Do you know how to fix it?",
    "Worker: I'm not sure, but I know you'll need the code to access the terminal",
    "Do you know the code?",
    "Worker: Shouldn't you already know it? eh, whatever it's 6843",
    "Thanks, I better get going.");
let panelLeftPrompt = new Array("There doesn't appear to be anything over here");
let panelAheadPrompt = new Array("It looks like there's a light out up ahead.",
    "It's pretty close to the main control room",
    "Maybe that's whats causing the ship to crash.");
let panelRightPrompt = new Array("Nothing over here.");
let brokenLightPrompt = new Array("I fixed the broken lightbulb", "It doesn't appear to have fixed the ship", "There must be something broken somewhere else", "The main control room maybe?");
let finishedPanelPrompt = new Array("That doesn't appear to have fixed the ship",
    "There must be something else that needs fixed",
    "I should keep looking");
let emptyPrompt = new Array("");
let finishedLightbulbPrompt = new Array("I made it to the control room",
    "Things are looking dire");
let controlRoomPrompt = new Array("I've made it to the main control room, I need to enter the code to access the Main Terminal", "");

// current prompt and current line
let promptsArray = new Array(introPrompt, panelPrompt, leavePrompt, talkPrompt, panelLeftPrompt, panelAheadPrompt, panelRightPrompt, brokenLightPrompt, finishedPanelPrompt, emptyPrompt, finishedLightbulbPrompt, controlRoomPrompt);
let current_prompt = promptsArray[0];
let current_line = 0;

// buttons array
let btns = [];

// state flags
let endOfRoute = false;
let endOfDialogue = null;

let room = new ShipRoom(); // ship room object - imported from game-state

class ShipPuzzle {
    constructor(name, solved = false){
        this.name = name;
        this.solved = solved;
    }

    startPuzzle(){ // determines which puzzle to start based on it's name, then starts the corresponding puzzle
        switch (this.name){
            case "panel-puzzle":
                PanelPuzzle();
                break;
            case "lightbulb-puzzle":
                lightbulbPuzzle();
                break;
            case "control-access":
                ControlRoomAccess();
                break;
            case "control-terminal":
                ControlRoomPuzzle();
                break;
        }
    }

    puzzleSolved(followUp){
        this.solved = true;
        followUp();
    }
}

// ship puzzle objects - one for each puzzle
let panel = new ShipPuzzle("panel-puzzle");
let lightbulb = new ShipPuzzle("lightbulb-puzzle");
let controlAccess = new ShipPuzzle("control-access");
let controlRoom = new ShipPuzzle("control-terminal");



// starts the maintenance worker route
export function startMaintenanceRoute(introElements) {
    // hide intro elements
    introElements.forEach(el => {
        if (el) {
            el.hidden = true;
            el.style.display = "none";
        }
    })

    //show next button
    nextBTN.hidden = false;


    // change background
    room.moveRooms("hangar");

    // center the ghost
    //ghost.style.cssText = "position: relative; top: 50%; transform: translateY(100%);";


    // moves next button to bottom right corner
    // nextBTN.style.cssText = "position: fixed; bottom: 30px; right: 40px; font-size: 20px; z-index: 10;";


    // creates maintenance workers <p> tag used for dialogue
    let maintenanceText = document.createElement("p");
    maintenanceText.innerHTML = "";
    maintenanceText.id = "maintenance-text";
    maintenanceText.style.color = playerSettings.textColor;
    bg.appendChild(maintenanceText);

    // starts maintenance worker intro dialogue
    nextScene(current_prompt[current_line]);
    current_line++;


    // calls for next line to be shown and progresses to next line
    // stops going to next line when script is at its end
    nextBTN.addEventListener("click", function (event) {
        event.preventDefault();
        if (current_line < current_prompt.length) {
            nextScene(current_prompt[current_line]);
            current_line++
        }
        else if (current_line == current_prompt.length && current_prompt == introPrompt) { // creates the new option buttons at the end of the passenger intro script
            hideNextBTN();
            addNewOption("Fix Broken Panel", "panel-BTN", 1, startPanelPuzzle);
            addNewOption("Leave Room", "leave-room-BTN", 2, LeaveRoom);
            addNewOption("Talk to other Maintenance Worker", "talk-BTN", 3, TalkToOther);

            current_line++;
        }
        else if (current_line == current_prompt.length && current_prompt == finishedPanelPrompt && endOfRoute) { // crashes the ship once the player finishs the dialogue for the route
            shipCrash();
        }
        else if (current_line == current_prompt.length && current_prompt == finishedLightbulbPrompt && endOfRoute) { // crashes the ship once the player finishs the dialogue for the route
            shipCrash();
        }
        else if (endOfDialogue) {
            // empty dialogue is an empty variable UNTIL something gets assigned to it. Whenever a function gets assigned to it, it then runs that function once the dialogue has finished.
            hideNextBTN(); // hides the next btn when dialogue finishes
            endOfDialogue() // calls function assigned to endOfDialogue
            endOfDialogue = null; // reassigns it to null after running it
        }
    })


}

function hideNextBTN(){ // hides the next button
    nextBTN.style.display = "none";

}


// changes text element + displays new dialogue line
function Narration(line) {
    let maintenanceText = document.getElementById('maintenance-text');
    maintenanceText.innerHTML = line;
}

// updates line:
function nextScene(line = '') {
    // Narration
    if (line.startsWith("Worker: ")){
        Narration(line);
    }
    else{
        Narration(playerSettings.name + ": " + line);

    }
}

// used to create a new button
// pass in a name (assigned to the innerHTML of the button), id, prompt (reference to the prompts array), and function to call when clicked (optional)
function addNewOption(BTNname, BTNid, prompt, onClickAction) {
    let btnContainer = document.getElementById("options-container"); // creates a container for newly created buttons
    if (!btnContainer) { // if a button container does not already exist
        btnContainer = document.createElement("div");
        btnContainer.id = "options-container";
        btnContainer.style.cssText = "position: fixed; bottom: 70px; left: 50%; transform: translateX(-50%); display: flex; gap: 15px; z-index: 100;"
        // ^^ CSS formatting for BTN container, controls where new buttons appear when they are created.
        bg.appendChild(btnContainer); // appends to the background
    }


    let newBTN = document.createElement("button"); // creates new button
    newBTN.innerHTML = BTNname; // assigns it's name to its innerHTML
    newBTN.id = BTNid; // assignes its id
    newBTN.style.fontSize = "20px"; // changes it's fontsize

    btnContainer.appendChild(newBTN); // appends to the background
    btns.push(newBTN); // adds to btns array


    newBTN.addEventListener("click", function () { // gives newly created buttons an event listener
        nextBTN.style.display = "block";
        current_prompt = promptsArray[prompt]; // assigns the new text prompt
        current_line = 0; // resets the line of the text prompt to 0
        nextScene(current_prompt[current_line]); // starts the new text prompt
        newBTN.hidden = true; // hides button after it has been clicked (prevents it from being clicked more than once)
        newBTN.style.display = "none";
        if (typeof onClickAction == "function") { // this check makes passing in a function **optional**
            onClickAction(); // runs function attached to the button (passed in as an argument)
        }
    })
}

// hides all buttons in the btns list
function hidePathButtons() {
    btns.forEach(el => {
        if (el) {
            el.hidden = true;
            el.style.display = "none";
        }
    })
}

// starts pre-panel puzzle dialogue and creates a button that starts the puzzle when pressed
function startPanelPuzzle() {
    hidePathButtons(); // hides any other buttons
    endOfDialogue = function () {
        addNewOption("Start Puzzle", "start-panel-puzzle", 9, function(){
            panel.startPuzzle()
        });
    }

}

// attached to: panel btn
// starts and runs the entirety of the panel puzzle
function PanelPuzzle() {
    hidePathButtons(); // hides other buttons
    ghost.style.display = "none";

    let icons = ["⚡", "⚙️", "🔧", "🔋"]; // potential icons
    let targetIcon = "⚡"; // icon all buttons need to be aligned to
    let button1status = Math.floor(Math.random() * icons.length); // randomly assigns the starting icon for button 1
    let button2status = Math.floor(Math.random() * icons.length); // randomly assigns the starting icon for button 2
    let button3status = Math.floor(Math.random() * icons.length); // randomly assigns the starting icon for button 3
    let buttonStates = [button1status, button2status, button3status]; // array with all 3 puzzle buttons

    let panelPuzzleBG = document.createElement("div"); // div to hold and format puzzle + provide a background
    panelPuzzleBG.id = "panel-puzzle-bg";
    panelPuzzleBG.style.cssText = "background: rgba(15, 23, 42, 0.95); border: 2px solid #38bdf8; padding: 20px; border-radius: 8px; color: white; text-align: center; max-width: 450px; margin: 20px auto;";

    let instructionsText = document.createElement("p"); // instructions
    instructionsText.innerHTML = "Align all 3 circuits to ⚡ to fix the panel";
    panelPuzzleBG.appendChild(instructionsText);

    let buttonsRow = document.createElement("div"); // div to hold and format the row of puzzle buttons
    buttonsRow.style.cssText = "display: flex; justify-content: center; gap: 15px; margin: 20px 0;";

    for (let i = 0; i < 3; i++) { // loops three times (to create 3 buttons for the puzzle)
        let panelPuzzleBTN = document.createElement("button");
        panelPuzzleBTN.innerHTML = icons[buttonStates[i]]; // give each button an icon

        panelPuzzleBTN.style.cssText = "width: 100px; height: 100px; font-size: 28px; background: #1e293b; border: 2px solid #64748b; border-radius: 6px; color: white; cursor: pointer; display: flex; align-items: center; justify-content: center;";

        buttonsRow.appendChild(panelPuzzleBTN);

        panelPuzzleBTN.addEventListener("click", function () {
            // when a button is clicked it cycles through each of the icons/states
            buttonStates[i] = buttonStates[i] + 1;
            if (buttonStates[i] >= icons.length) {
                buttonStates[i] = 0;
            }
            let currentIcon = icons[buttonStates[i]];
            panelPuzzleBTN.innerHTML = currentIcon;

            if (currentIcon == targetIcon) { // if it cycles to the correct icon
                panelPuzzleBTN.style.borderColor = "#22c55e"
                panelPuzzleBTN.style.background = "#14532d"
            }
            else { // if it is not displaying the correct icon
                panelPuzzleBTN.style.borderColor = "#64748b"
                panelPuzzleBTN.style.background = "#1e293b"
            }

            CheckForMatch(); // checks that all of the buttons match
        })
    }

    panelPuzzleBG.appendChild(buttonsRow);
    bg.appendChild(panelPuzzleBG);

    function CheckForMatch() {
        let allIconsMatched = true; // all are matched by default ... 
        for (let i = 0; i < buttonStates.length; i++) {
            if (icons[buttonStates[i]] != targetIcon) { // ... and if one is found that DOESN'T match, it gets set to false
                allIconsMatched = false;
            }
        }

        if (allIconsMatched) { // if they all match, puzzle is ended with a slight pause
            setTimeout(function () {
                panelPuzzleBG.remove();
                panel.puzzleSolved(panelSuccess);
            }, 750);
        }
    }

    function panelSuccess() {
        Narration("The panel clicks into place.")
        addNewOption("Look around", 'leave-btn', 8); // story continues

        endOfRoute = true; // marks the end of this route
        ghost.style.display = "block"; // brings back the ghost
        hideNextBTN(); // hides next button
    }
}

// attached to: leave room btn
function LeaveRoom() {
    hidePathButtons(); // hides other buttons
    room.moveRooms("corridor"); // changes background img
    endOfDialogue = function () { // called once the player gets to the end of the current dialogue array
        addNewOption("Look to The Left", "look-left", 4, hideNextBTN);
        addNewOption("Look Ahead", "look-ahead", 5, brokenLightbulb); // progresses story
        addNewOption("Look to The Right", "look-right", 6, hideNextBTN);
    }


}


// attached to: talk to maintenance worker btn
function TalkToOther() {
    hidePathButtons(); // hides other buttons
    endOfDialogue = function () { // called once the player gets to the end of the current dialogue array
        addNewOption("Go To Main Control Room", "main-control-room", 11, function(){
            controlAccess.startPuzzle(); // starts the puzzle
        });
    }
}

function ControlRoomAccess() {
    // control room access puzzle
    // requires the player to input a code found earlier in the route (code: 6843)
    room.moveRooms("engine-red"); // changes background img
    ghost.style.display = "none"; // hide ghost
    hideNextBTN();// hides next btn

    // puzzle background
    let accessBox = document.createElement("div");
    accessBox.id = "access-puzzle-box";
    accessBox.style.cssText = "background: rgba(15, 23, 42, 0.95); border: 2px solid #38bdf8; padding: 20px; border-radius: 8px; color: white; text-align: center; max-width: 450px; margin: 20px auto;";

    // puzzle title
    let titleText = document.createElement("h3");
    titleText.textContent = "Main Terminal - Security Clearance";
    accessBox.appendChild(titleText);

    // puzzle instructions
    let instructionsText = document.createElement("p");
    instructionsText.innerHTML = "Enter the 4-digit security code."
    accessBox.appendChild(instructionsText);

    // code input field
    let codeInput = document.createElement("input");
    codeInput.type = "text";
    codeInput.id = "main-control-code";
    codeInput.placeholder = "Enter Code...";
    codeInput.style.cssText = "padding: 8px; font-size: 16px; margin-right: 10px; border-radius: 4px; border: 1px solid #64748b; background: #1e293b; color: white; width: 150px;";
    accessBox.appendChild(codeInput);

    // code submit button
    let codeSubmit = document.createElement("button");
    codeSubmit.id = "submit-code";
    codeSubmit.innerHTML = "Submit Code";
    codeSubmit.style.cssText = "padding: 8px 16px; font-size: 16px; background: #22c55e; color: white; border: none; border-radius: 4px; cursor: pointer;";
    accessBox.appendChild(codeSubmit);

    // feedback after the player tries to submit something
    let inputFeedback = document.createElement("p");
    inputFeedback.style.fontSize = "14px";
    inputFeedback.style.marginTop = "15px";
    accessBox.appendChild(inputFeedback);

    bg.appendChild(accessBox)

    codeSubmit.addEventListener("click", function (event) { // when the submit button is clicked ... 
        event.preventDefault();

        if (codeInput.value == "6843") { // if input was correct
            ghost.style.display = "block"; // brings back the ghost
            accessBox.remove(); // removes puzzle
            controlAccess.puzzleSolved(function(){
                controlRoom.startPuzzle()}); // starts the next puzzle: control room puzzle
        }
        else { // if the input was incorrect
            inputFeedback.style.color = "#ef4444"; // feedback text turns red
            inputFeedback.innerHTML = "Invalid Code. Access Denied."; // feedback tells them their input was incorrect
        }
    })
}

function ControlRoomPuzzle() {
    // control room puzzle
    // asks the player to unscramble a word (word: stabilize)
    hidePathButtons(); // hides buttons
    ghost.style.display = "none"; // hides ghost

    // puzzle background
    let controlRoomBG = document.createElement("div");
    controlRoomBG.id = "control-puzzle-bg";
    controlRoomBG.style.cssText = "background: rgba(15, 23, 42, 0.95); border: 2px solid #38bdf8; padding: 20px; border-radius: 8px; color: white; text-align: center; max-width: 450px; margin: 20px auto;";
    bg.appendChild(controlRoomBG);

    // puzzle title
    let puzzleTitle = document.createElement("h3");
    puzzleTitle.innerHTML = "Main Terminal";
    controlRoomBG.appendChild(puzzleTitle);

    // puzzle instructions container
    let instructionsContainer = document.createElement("div");
    instructionsContainer.style.cssText = "display: flex; justify-content: center; gap: 15px";
    controlRoomBG.appendChild(instructionsContainer);

    // puzzle elements container
    let puzzleRow = document.createElement("div");
    puzzleRow.style.cssText = "display:flex; justify-content: center; align-items: center; gap: 15px; margin-top: 15px";
    controlRoomBG.appendChild(puzzleRow);

    // puzzle instructions
    let instructionsText = document.createElement("p");
    instructionsText.innerHTML = "Unscramble the word to fix the main core!"
    instructionsContainer.appendChild(instructionsText);

    // puzzle text
    let puzzleText = document.createElement("p");
    puzzleText.innerHTML = "Scrambled:"
    puzzleText.style.fontWeight = "bold";
    puzzleRow.appendChild(puzzleText);

    // scrambled word text
    let scrambledWord = document.createElement("p");
    scrambledWord.innerHTML = "I T S E L A B A Z";
    scrambledWord.style.cssText = "color: #38bdf8; font-size: 20px; letter-spacing: 2px";
    puzzleRow.appendChild(scrambledWord);

    // puzzle input field
    let puzzleInput = document.createElement("input");
    puzzleInput.type = "text";
    puzzleInput.placeholder = "Type the unscrambled word...";
    puzzleInput.style.cssText = "padding: 8px; font-size: 16px; margin-right: 10px; border-radius: 4px; border: 1px solid #64748b; background: #1e293b; color: white;";
    controlRoomBG.appendChild(puzzleInput);

    // puzzle submit btn
    let submitBTN = document.createElement("button");
    submitBTN.innerHTML = "Execute";
    submitBTN.style.cssText = "padding: 8px 16px; font-size: 16px; background: #22c55e; color: white; border: none; border-radius: 4px; cursor: pointer;";
    controlRoomBG.appendChild(submitBTN);

    // puzzle feedback after submission
    let inputFeedback = document.createElement("p");
    inputFeedback.style.fontSize = "14px";
    inputFeedback.style.marginTop = "15px";
    controlRoomBG.appendChild(inputFeedback);

    submitBTN.addEventListener("click", function () { // when the submit button is pressed...
        let userGuess = puzzleInput.value.toUpperCase();

        if (userGuess == "STABILIZE") { // checks if the correct work has been submitted; if it has ... 
            inputFeedback.style.color = "#22c55e";
            inputFeedback.innerHTML = "The main core has been repaired."

            puzzleInput.hidden = true;
            puzzleInput.style.display = "none";

            submitBTN.hidden = true;
            submitBTN.style.display = "none";


            setTimeout(function () { // removed puzzle with a pause
                controlRoomBG.remove();
                controlRoom.puzzleSolved(controlRoomSuccess);
            }, 1500);
        }
        else { // if it hasn't ... 
            inputFeedback.style.color = "#ef4444";
            inputFeedback.innerHTML = "Incorrect: Try Again." // gives feedback that input was incorrect
        }
    })


    function controlRoomSuccess() { // if the player completes the control room puzzle ... 
        ghost.style.display = "block"; // brings back ghost
        room.moveRooms("engine-blue"); // changes background img
        Narration("The main terminal turns blue. You've successfully stabilized the ship just in time!"); // tells they fixed the ship
        endOfRoute = true; // marks as the end of the route

        // victory text - this is the winning route
        let victoryText = document.createElement("h2");
        victoryText.textContent = "YOU WIN! SHIP SAVED!";
        victoryText.style.cssText = "position: fixed; top: 15%; left: 50%; transform: translateX(-50%); font-size: 36px; color: #22c55e; text-shadow: 0 0 10px rgba(34, 197, 94, 0.5); z-index: 100; text-align: center;";
        bg.appendChild(victoryText);

        // container for formatting buttons
        let btnContainer = document.getElementById("options-container");
        if (!btnContainer) {
            btnContainer = document.createElement("div");
            btnContainer.id = "options-container";
            btnContainer.style.cssText = "position: fixed; bottom: 70px; left: 50%; transform: translateX(-50%); display: flex; gap: 15px; z-index: 100;"
            bg.appendChild(btnContainer);
        }

        
        // play again button
        let playAgain = document.createElement("button");
        playAgain.innerHTML = "Play Again?";
        playAgain.style.fontSize = "20px";
        btnContainer.appendChild(playAgain);
        playAgain.addEventListener("click", function () {
            window.location.reload();
        })
    }
}


function brokenLightbulb() {
    hidePathButtons(); // hides other buttons
    endOfDialogue = function () { // called once the player gets to the end of the current dialogue array
        addNewOption("Go to Broken Lightbulb", "broken-lightbulb", 9, function(){
            lightbulb.startPuzzle(); // starts lightbulb puzzle
        });
    }

}

let activeKeyListener = null;

function lightbulbPuzzle() {
    hidePathButtons(); // hides other buttons
    hideNextBTN(); // hides next button
    ghost.style.display = "none"; // hide the ghost

    let switches = [false, false, true]; // starting switch positions
    let correctSwitches = [true, false, false]; // correct switch positions ( to win puzzle )

    // puzzle background
    let lightswitchBG = document.createElement("div");
    lightswitchBG.id = "lightswitch-bg";
    lightswitchBG.style.cssText = "background: rgba(15, 23, 42, 0.95); border: 2px solid #38bdf8; padding: 20px; border-radius: 8px; color: white; text-align: center; max-width: 450px; margin: 20px auto;";
    bg.appendChild(lightswitchBG);

    // puzzle title
    let puzzleTitle = document.createElement("h3");
    puzzleTitle.innerHTML = "Corridor Breaker Box";
    lightswitchBG.appendChild(puzzleTitle);

    // puzzle instructions background / container
    let instructionsBG = document.createElement("div");
    instructionsBG.id = "instructions-bg";
    lightswitchBG.appendChild(instructionsBG);

    // puzzle instructions
    let instructionsText1 = document.createElement("p");
    instructionsText1.innerHTML = "Press Keys [1], [2], and [3] to toggle switches";
    let instructionsText2 = document.createElement("p");
    instructionsText2.innerHTML = "Press [Enter] to test the circuit";
    instructionsBG.appendChild(instructionsText1);
    instructionsBG.appendChild(instructionsText2);

    // container for the switches
    let switchesRow = document.createElement("div");
    switchesRow.style.cssText = "display: flex; justify-content: center; gap: 15px; margin: 20px 0;";

    let switchesBoxes = [];

    for (let i = 0; i < 3; i++) { // loops 3 times (to create 3 switches)
        let box = document.createElement("div"); // container for switch
        box.style.cssText = "width: 80px; height: 90px; background: #1e293b; border: 2px solid #64748b; border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: monospace;";

        // label of switch
        let boxLabel = document.createElement("span");
        boxLabel.innerHTML = "Breaker " + (i + 1);
        boxLabel.style.fontSize = "12px";
        boxLabel.style.marginBottom = "5px";
        box.appendChild(boxLabel);

        // switch indicator (ON or OFF)
        let switchIndicator = document.createElement("span");
        switchIndicator.id = "switch-indicator-" + i;
        switchIndicator.innerHTML = switches[i] ? "ON" : "OFF";
        switchIndicator.style.cssText = "font-weight: bold; font-size: 16px; color: " + (switches[i] ? '#22c55e' : '#ef4444') + ";";
        box.appendChild(switchIndicator);

        switchesBoxes.push({ box, switchIndicator });

        switchesRow.appendChild(box);
    }

    lightswitchBG.appendChild(switchesRow);

    // puzzle feedback
    let feedback = document.createElement("p");
    feedback.id = "puzzle-feedback";
    feedback.style.fontSize = "14px";
    feedback.style.color = "#94a3b8";
    lightswitchBG.appendChild(feedback);

    function UpdateSwitches() { // called when player presses [1], [2], or [3]; visually updates the switches
        for (let i = 0; i < 3; i++) {
            let tempSwitch = switchesBoxes[i];
            tempSwitch.switchIndicator.innerHTML = switches[i] ? "ON" : "OFF";
            tempSwitch.switchIndicator.style.color = switches[i] ? "#22c55e" : "#ef4444";
            tempSwitch.box.style.borderColor = switches[i] ? "#22c55e" : "#64748b";
        }
    }


    activeKeyListener = function (event) { // keydown listener
        if (event.key == "1") { // changes position of switch 1 
            switches[0] = !switches[0];
            UpdateSwitches();
        }
        else if (event.key == "2") { // changes position of switch 2
            switches[1] = !switches[1];
            UpdateSwitches();
        }
        else if (event.key == "3") { // changes position of switch 3 
            switches[2] = !switches[2];
            UpdateSwitches();
        }
        else if (event.key == "Enter") { // if enter key is pressed
            // checks if the puzzle has been successfully completed
            let switchesSolved = false;
            if (switches[0] == correctSwitches[0] && switches[1] == correctSwitches[1] && switches[2] == correctSwitches[2]) { // if all the switches match the correct switch positions
                switchesSolved = true;
            }

            if (switchesSolved) {
                feedback.style.color = "#22c55e";
                feedback.innerHTML = "The lightswitch has been fixed."

                document.removeEventListener("keydown", activeKeyListener);

                setTimeout(function () { // removes puzzle with a small delay
                    lightswitchBG.remove();
                    lightbulb.puzzleSolved(lightbulbSuccess);
                }, 1500)
            }
            else {
                feedback.style.color = "#ef4444";
                feedback.innerHTML = "Incorrect breaker combination! Try again!"; //  gives feeback that the attempt was unsuccessful
            }


        }
    }


    function lightbulbSuccess() {
        nextBTN.style.display = "block"; // brings back next button
        ghost.style.display = "block"; // bring back ghost

        endOfDialogue = function () { // called once the player gets to the end of the current dialogue array
            addNewOption("Head to Main Control Room", "control-room-btn", 10, goToControlRoom);
        }

    }

    document.addEventListener("keydown", activeKeyListener); // starts keydown listener
}

function goToControlRoom() {
    room.moveRooms("engine-red"); // changes background img
    endOfRoute = true; // indicates end of the route
}


function shipCrash() {// called at the end of a losing route
    Narration("You ran out of time and the ship crashed. Maybe there's another way?");
    hideNextBTN(); // hides next btn
    let btnContainer = document.getElementById("options-container");
    if (!btnContainer) {
        btnContainer = document.createElement("div");
        btnContainer.id = "options-container";
        btnContainer.style.cssText = "position: fixed; bottom: 70px; left: 50%; transform: translateX(-50%); display: flex; gap: 15px; z-index: 100;"

        bg.appendChild(btnContainer);
    }

    let retryBTN = document.createElement("button");
    retryBTN.innerHTML = "Try Again?";
    retryBTN.style.fontSize = "20px";

    endOfRoute = false;

    btnContainer.appendChild(retryBTN);

    retryBTN.addEventListener("click", function () {
        window.location.reload();
    })

}

