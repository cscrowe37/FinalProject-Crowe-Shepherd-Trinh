// maintenance worker branch

let ghost = document.getElementById("ghost");
let nextBTN = document.getElementById("next");

// dialog tree
let introPrompt = new Array("I've possessed the maintenance worker. I wonder if theres something I can fix?",
    "That panel over there looks likes its broken, could that be what's causing the ship to crash?",
    "There is also a door leading into the hallway, maybe there's a bigger issue out there.",
    "Or maybe I could talk to the other maintenance worker over there to get a clue");
let panelPrompt = new Array("Okay, let's take a look at this panel", "Oh, I think I get it, these symbols are supposed to match, but it looks like they got misaligned", "I just need to realign them");
let leavePrompt = new Array("Alright, I've entered the cooridoor", "Oh, the lightbulb ahead looks likes its broken", "It's pretty close to the main control room and could be causing some issues");
let talkPrompt = new Array("You talk to another Maintenance Worker", "Ghost: Have you heard about what's causing the ship to crash?", "Worker: It's something in the main control room", "Worker: I heard there's a critical failure that needs fixing", "Ghost: Do you know how to fix it?", "Worker: I'm not sure, but I know you'll need the code to access the terminal", "Ghost: Do you know the code?", "Worker: Shouldn't you already know it? eh, whatever its 6843", "Ghost: Thanks, I better get going.");

let panelLeftPrompt = new Array("There doesn't appear to be anything over here", "I should keep looking");
let panelAheadPrompt = new Array("It looks like there's a light out up ahead.", "It's pretty close to the main control room", "Maybe that's whats causing the ship to crash.");
let panelRightPrompt = new Array("Nothing over here.", "I should keep looking");

let brokenLightPrompt = new Array("You've arrived at the broken lightbulb.", "Instructions", "Puzzle");
let finishedPanelPrompt = new Array("You fixed the panel", "That doesn't appear to have fixed the ship", "There must be something else that needs fixed", " I should keep looking");

let emptyPrompt = new Array("");

let finishedLightbulbPrompt = new Array("You make it to the control room", "Things are looking dire");

let controlRoomPrompt = new Array("I've made it to the main control room", " I need to enter the code to access the Main Terminal");

// current prompt and current line
let promptsArray = new Array(introPrompt, panelPrompt, leavePrompt, talkPrompt, panelLeftPrompt, panelAheadPrompt, panelRightPrompt, brokenLightPrompt, finishedPanelPrompt, emptyPrompt, finishedLightbulbPrompt, controlRoomPrompt);
let current_prompt = promptsArray[0];
let current_line = 0;

// buttons array
let btns = [];

// end of route check
let endOfRoute = false;


// starts the maintenance worker route
export function startMaintenanceRoute(introElements) {
    // hide intro elements
    introElements.forEach(el => {
        if (el) {
            el.hidden = true;
            el.style.display = "none";
        }
    })


    // change background
    bg.style.backgroundImage = "url('img/potentialBGs/Hangar.png')";//this a comment to help github refresh this line with a change

    // center the ghost
    ghost.style.position = "relative";
    ghost.style.top = "50%";
    ghost.style.transform = "translateY(100%)";

    // moves next button to bottom right corner
    nextBTN.style.position = "fixed";
    nextBTN.style.bottom = "30px";
    nextBTN.style.right = "40px";
    nextBTN.style.fontSize = "20px";
    nextBTN.style.zIndex = 10;


    // write your branch code here:
    let maintenanceText = document.createElement("p");
    maintenanceText.innerHTML = "";
    maintenanceText.id = "maintenance-text";
    bg.appendChild(maintenanceText);

    nextScene(current_prompt[current_line]);


    // calls for next line to be shown and progresses to next line
    // stops going to next line when script is at its end
    nextBTN.addEventListener("click", function (event) {
        event.preventDefault();
        if (current_line < current_prompt.length) {
            nextScene(current_prompt[current_line]);
            current_line++
        }
        else if (current_line == current_prompt.length && current_prompt == introPrompt) { // calls the path buttons at the end of the passenger intro script
            addNewOption("Fix Broken Panel", "panel-BTN", 1, startPanelPuzzle);
            addNewOption("Leave Room", "leave-room-BTN", 2, LeaveRoom);
            addNewOption("Talk to other Maintenance Worker", "talk-BTN", 3, TalkToOther);

            current_line++;
        }
        else if (current_line == current_prompt.length && current_prompt == finishedPanelPrompt && endOfRoute){
            shipCrash();
        }
        else if (current_line == current_prompt.length && current_prompt == finishedLightbulbPrompt && endOfRoute){
            shipCrash();
        }
    })


}


// changes text element
function Narration(line) {
    let maintenanceText = document.getElementById('maintenance-text');
    maintenanceText.innerHTML = line;
}

// updates line, updates background: keeps current background if none called, moves ghost if needed
function nextScene(line = '', scene = '_') {
    // Narration
    Narration(line);
    if (scene != '-') {
        // change background
    }
}

// used to create a new button
// pass in a name (assigned to the innerHTML of the button), id, prompt (reference to the prompts array), and function to call when clicked
function addNewOption(BTNname, BTNid, prompt, onClickAction) {
    let btnContainer = document.getElementById("options-container");
    if (!btnContainer){
        btnContainer = document.createElement("div");
        btnContainer.id = "options-container";
        btnContainer.style.position = "fixed";
        btnContainer.style.bottom = "70px";
        btnContainer.style.left = "50%";
        btnContainer.style.transform = "translateX(-50%)";
        btnContainer.style.display = "flex";
        btnContainer.style.gap = "15px";
        btnContainer.style.zIndex = "100";
        bg.appendChild(btnContainer);
    }


    let newBTN = document.createElement("button"); // creates new button
    newBTN.innerHTML = BTNname; // assigns it's name to its innerHTML
    newBTN.id = BTNid; // assignes its id
    newBTN.style.fontSize = "20px";

    btnContainer.appendChild(newBTN); // appends to the background
    btns.push(newBTN); // adds to btns array
    

    newBTN.addEventListener("click", function (event) {
        current_prompt = promptsArray[prompt]; // starts the new text prompt
        current_line = 0;
        nextScene(current_prompt[current_line]);
        newBTN.hidden = true;
        newBTN.style.display = "none";
        if (typeof onClickAction === "function") { // this check makes passing in a function **optional**
            onClickAction(); // runs function attached to the button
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

let panelSolved = false;

function startPanelPuzzle(){
    hidePathButtons();
    addNewOption("Start Puzzle", "start-panel-puzzle", 9, PanelPuzzle);

}

// attached to: panel btn
function PanelPuzzle() {
    console.log("you chose the panel puzzle");
    hidePathButtons(); // hides other buttons
    ghost.style.display = "none";

    const symbols = ["⚡", "⚙️", "🔋", "🔧"];
    const targetSymbol = "⚡";
    let dialStates = [1, 2, 3];

    let puzzleBox = document.createElement("div");
    puzzleBox.id = "panel-puzzle-box";
    puzzleBox.style.cssText = "background: rgba(15, 23, 42, 0.95); border: 2px solid #38bdf8; padding: 20px; border-radius: 8px; color: white; text-align: center; max-width: 450px; margin: 20px auto;";
    
    let goalText = document.createElement("p");
    goalText.textContent = `Align all 3 circuits to [${targetSymbol}] to restore auxiliary power!`;
    puzzleBox.appendChild(goalText);

    let dialsRow = document.createElement("div");
    dialsRow.style.cssText = "display: flex; justify-content: center; gap: 15px; margin: 20px 0;";
    
    for (let i = 0; i < 3; i++){
        let dialBTN = document.createElement("button");
        dialBTN.textContent = symbols[dialStates[i]];

        dialBTN.style.cssText = "width: 70px; height: 80px; font-size: 28px; background: #1e293b; border: 2px solid #64748b; border-radius: 6px; color: white; cursor: pointer; display: flex; align-items: center; justify-content: center;";
        
        dialBTN.addEventListener("click", function(){
            if (panelSolved) return;

            dialStates[i] = (dialStates[i] + 1) % symbols.length;
            let currentSymbol = symbols[dialStates[i]];
            dialBTN.textContent = currentSymbol;

            if (currentSymbol === targetSymbol){
                dialBTN.style.borderColor = "#22c55e"
                dialBTN.style.background = "#14532d";
            }
            else{
                dialBTN.style.borderColor = "#64748b"
                dialBTN.style.background = "#1e293b"
            }

            checkAlignment();
        });

        dialsRow.appendChild(dialBTN);
    }
    puzzleBox.appendChild(dialsRow);

    bg.appendChild(puzzleBox);

    function checkAlignment(){
        let allMatched = true;
        for (let i=0; i<dialStates.length; i++){
            if (symbols[dialStates[i]] !== targetSymbol){
                allMatched = false;
            }
        }

        if (allMatched){
            panelSolved = true;
            puzzleBox.remove();
            nextBTN.style.display = "fixed";
            panelSuccess()
        }

    }

    function panelSuccess(){
        Narration("The panel clicks into place.")
        addNewOption("Go to next room", 'leave-btn', 8);
        endOfRoute = true;
        ghost.style.display = "block";
    }
}

// attached to: leave room btn
function LeaveRoom() {
    hidePathButtons(); // hides other buttons
    bg.style.backgroundImage = "url('img/potentialBGs/Corridor.png')";
    addNewOption("Look to The Left", "look-left", 4);
    addNewOption("Look Ahead", "look-ahead", 5, brokenLightbulb);
    addNewOption("Look to The Right", "look-right", 6);
    
}


// attached to: talk to maintenance worker btn
function TalkToOther() {
    hidePathButtons(); // hides other buttons
    console.log("You chose to talk to the other maintenance worker.")
    addNewOption("Go To Main Control Room", "main-control-room", 11, ControlRoomAccess);
}

function ControlRoomAccess(){
    bg.style.backgroundImage = "url('img/potentialBGs/Engine room redder.png')";
    ghost.style.display = "none";

    let accessBox = document.createElement("div");
    accessBox.id = "access-puzzle-box";
    accessBox.style.cssText = "background: rgba(15, 23, 42, 0.95); border: 2px solid #38bdf8; padding: 20px; border-radius: 8px; color: white; text-align: center; max-width: 450px; margin: 20px auto;";

    let titleText = document.createElement("h3");
    titleText.textContent = "Main Terminal - Security Clearance";
    accessBox.appendChild(titleText);

    let instructionsText = document.createElement("p");
    instructionsText.innerHTML = "Enter the 4-digit security code."
    accessBox.appendChild(instructionsText);

    let codeInput = document.createElement("input");
    codeInput.type = "text";
    codeInput.id = "main-control-code";
    codeInput.placeholder = "Enter Code...";
    codeInput.style.cssText = "padding: 8px; font-size: 16px; margin-right: 10px; border-radius: 4px; border: 1px solid #64748b; background: #1e293b; color: white; width: 150px;";
    accessBox.appendChild(codeInput);


    let codeSubmit = document.createElement("button");
    codeSubmit.id = "submit-code";
    codeSubmit.innerHTML = "Submit Code";
    codeSubmit.style.cssText = "padding: 8px 16px; font-size: 16px; background: #22c55e; color: white; border: none; border-radius: 4px; cursor: pointer;";
    accessBox.appendChild(codeSubmit);

    let inputFeedback = document.createElement("p");
    inputFeedback.style.fontSize = "14px";
    inputFeedback.style.marginTop = "15px";
    accessBox.appendChild(inputFeedback);

    bg.appendChild(accessBox)

    codeSubmit.addEventListener("click", function(event){
        event.preventDefault();
        
        if (codeInput.value === "6843"){
            ghost.style.display = "block";
            accessBox.remove();
            ControlRoomPuzzle();
        }
        else{
            inputFeedback.style.color = "#ef4444";
            inputFeedback.innerHTML = "Invalid Code. Access Denied.";
        }
    })
}

function ControlRoomPuzzle(){
    hidePathButtons();
    ghost.style.display = "none";

    let puzzleBox = document.createElement("div");
    puzzleBox.id = "word-puzzle-box";
    puzzleBox.style.cssText = "background: rgba(15, 23, 42, 0.95); border: 2px solid #38bdf8; padding: 20px; border-radius: 8px; color: white; text-align: center; max-width: 450px; margin: 20px auto;";

    let titleText = document.createElement("h3");
    titleText.textContent = "Main Terminal - Override Sequence";
    puzzleBox.appendChild(titleText);

    let instructionsText = document.createElement("p");
    instructionsText.innerHTML = "Unscramble the emergency command word to stabilize the ship's core reactors.<br><b>Scrambled:</b> <span style='color: #38bdf8; font-size: 20px; letter-spacing: 2px;'>I T S E L A B A Z</span>";
    puzzleBox.appendChild(instructionsText);

    let guessInput = document.createElement("input");
    guessInput.type = "text";
    guessInput.placeholder = "Type your answer...";
    guessInput.style.cssText = "padding: 8px; font-size: 16px; margin-right: 10px; border-radius: 4px; border: 1px solid #64748b; background: #1e293b; color: white;";
    puzzleBox.appendChild(guessInput);

    let submitBTN = document.createElement("button");
    submitBTN.textContent = "Execute";
    submitBTN.style.cssText = "padding: 8px 16px; font-size: 16px; background: #22c55e; color: white; border: none; border-radius: 4px; cursor: pointer;";
    puzzleBox.appendChild(submitBTN);

    let feedbackP = document.createElement("p");
    feedbackP.style.fontsize = "14px";
    feedbackP.style.marginTop = "15px";
    puzzleBox.appendChild(feedbackP);

    bg.appendChild(puzzleBox);

    submitBTN.addEventListener("click", function(){
        let userGuess = guessInput.value.trim().toUpperCase();
        
        if(userGuess === "STABILIZE") {
            feedbackP.style.color = "#22c55e";
            feedbackP.textContent = "Access Granted Core stabilizers engaged successfully";
            guessInput.disabled = true;
            submitBTN.disabled = true;

            setTimeout(() => {
                puzzleBox.remove();
                controlRoomSuccess();
            }, 1500);
        }
        else {
            feedbackP.style.color = "#ef4444";
            feedbackP.textContent = "Access Denied: Invalid command sequence. Try again.";
        }

    });

    function controlRoomSuccess(){
        ghost.style.display = "block";
        bg.style.backgroundImage = "url('img/potentialBGs/Engine room basic.png')"
        Narration("The main terminal turns blue. You've successfully stabilized the ship just in time!");
        endOfRoute = true;

        let victoryText = document.createElement("h2");
        victoryText.textContent = "YOU WIN! SHIP SAVED!";
        victoryText.style.cssText = "position: fixed; top: 15%; left: 50%; transform: translateX(-50%); font-size: 36px; color: #22c55e; text-shadow: 0 0 10px rgba(34, 197, 94, 0.5); z-index: 100; text-align: center;";
        bg.appendChild(victoryText);

        let btnContainer = document.getElementById("options-container");
    if (!btnContainer){
        btnContainer = document.createElement("div");
        btnContainer.id = "options-container";
        btnContainer.style.position = "fixed";
        btnContainer.style.bottom = "70px";
        btnContainer.style.left = "50%";
        btnContainer.style.transform = "translateX(-50%)";
        btnContainer.style.display = "flex";
        btnContainer.style.gap = "15px";
        btnContainer.style.zIndex = "100";
        bg.appendChild(btnContainer);
    }

        let playAgain = document.createElement("button");
        playAgain.innerHTML = "Play Again?";
        playAgain.style.fontSize = "20px";
        btnContainer.appendChild(playAgain);
        playAgain.addEventListener("click", function(){
            window.location.reload();
        })
    }
}


function brokenLightbulb(){
    hidePathButtons();
    addNewOption("Go to Broken Lightbulb", "broken-lightbulb", 7, lightbulbPuzzle);
}

let lightbulbSolved = false;
let activeKeyListener = null;

function lightbulbPuzzle(){
    console.log("lightbulb puzzle started.");
    hidePathButtons();
    if(typeof nextBTN !== 'undefined' && nextBTN){
        nextBTN.style.display = "none";
        ghost.style.display = "none";
    }

    let switches = [false, true, false];
    const winningCombo = [true, false, true];

    let puzzleBox = document.createElement("div");
    puzzleBox.id = "lightbulb-puzzle-box";
    puzzleBox.style.cssText = "background: rgba(15, 23, 42, 0.95); border: 2px solid #38bdf8; padding: 20px; border-radius: 8px; color: white; text-align: center; max-width: 450px; margin: 20px auto;";
    
    let titleText = document.createElement("h3");
    titleText.textContent = "Corridor Breaker Box";
    puzzleBox.appendChild(titleText);

    let instructionText = document.createElement("p");
    instructionText.innerHTML = "Press keys <b>[1]</b>, <b>[2]</b>, and <b>[3]</b> to toggle switches. <br>Press <b>[Enter]</b> to test the circuit."
    puzzleBox.appendChild(instructionText);

    let switchesRow = document.createElement("div");
    switchesRow.style.cssText = "display: flex; justify-content: center; gap: 15px; margin: 20px 0;";
    
    let switchBoxes = [];


    for (let i = 0; i < 3; i++){
        let box = document.createElement("div");
        box.style.cssText = "width: 80px; height: 90px; background: #1e293b; border: 2px solid #64748b; border-radius: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: monospace;";

        let label = document.createElement("span");
        label.textContent = `Breaker ${i + 1}`;
        label.style.fontSize = "12px";
        label.style.marginBottom = "5px";
        box.appendChild(label);

        let statusIndicator = document.createElement("span");
        statusIndicator.id = `switch-status-${i}`;
        statusIndicator.textContent = switches[i] ? "ON" : "OFF";
        statusIndicator.style.cssText = `font-weight: bold; font-size: 16px; color: ${switches[i] ? '#22c55e' : '#ef4444'};`;
        box.appendChild(statusIndicator);

        switchBoxes.push({ box, statusIndicator });
        switchesRow.appendChild(box);
    }

    puzzleBox.appendChild(switchesRow);

    let feedbackP = document.createElement("p");
    feedbackP.id = "puzzle-feedback";
    feedbackP.style.fontSize = "14px";
    feedbackP.style.color = "#94a3b8";
    puzzleBox.appendChild(feedbackP);

    bg.appendChild(puzzleBox);

    function updateVisuals(){
        for(let i = 0; i < 3; i++){
            let item = switchBoxes[i];
            item.statusIndicator.textContent = switches[i] ? "ON" : "OFF";
            item.statusIndicator.style.color = switches[i] ? "#22c55e" : "#ef4444";
            item.box.style.borderColor = switches[i] ? "#22c55e" : "#64748b";
        }
    }

    activeKeyListener = function(event){
        if (lightbulbSolved) return;

        if (event.key === "1"){
            switches[0] = !switches[0];
            updateVisuals();
        }
        else if (event.key === "2"){
            switches[1] = !switches[1];
            updateVisuals();
        }
        else if (event.key === "3"){
            switches[2] = !switches[2];
            updateVisuals();
        }
        else if (event.key === "Enter"){
            let isCorrect = switches[0] === winningCombo[0] &&
                            switches[1] === winningCombo[1] &&
                            switches[2] === winningCombo[2];

            if (isCorrect) {
                lightbulbSolved = true;
                feedbackP.style.color = '#22c55e';
                feedbackP.textContent = "Circuit balanced! The lightbulb flashes on.";

                document.removeEventListener("keydown", activeKeyListener);

                setTimeout(() => {
                    puzzleBox.remove();
                    lightbulbSuccess();
                }, 1500);
            }
            else {
                feedbackP.style.color = "#ef4444";
                feedbackP.textContent = "Incorrect breaker combination! Sparks fly. Try a different setup.";
            };

            document.addEventListener("keydown", activeKeyListener);
        }

        function lightbulbSuccess(){
            Narration("The corridor light hums back to life. You can clearly see the secure pathway leading toward the main control room now.");
            nextBTN.style.display = "block";
            ghost.style.display = "block";

            addNewOption("Head to Main Control Room", "control-room-btn", 10, goToControlRoom);
        }

    }
    document.addEventListener("keydown", activeKeyListener);
}


function goToControlRoom(){
    bg.style.backgroundImage = "url('img/potentialBGs/Engine room redder.png')";
    endOfRoute = true;
}


function shipCrash(){
    Narration("You ran out of time and the ship crashed. Maybe there's another way?");
    let btnContainer = document.getElementById("options-container");
    if (!btnContainer){
        btnContainer = document.createElement("div");
        btnContainer.id = "options-container";
        btnContainer.style.position = "fixed";
        btnContainer.style.bottom = "70px";
        btnContainer.style.left = "50%";
        btnContainer.style.transform = "translateX(-50%)";
        btnContainer.style.display = "flex";
        btnContainer.style.gap = "15px";
        btnContainer.style.zIndex = "100";
        bg.appendChild(btnContainer);
    }

    let retryBTN = document.createElement("button");
    retryBTN.innerHTML = "Try Again?";
    retryBTN.style.fontSize = "20px";
    
    endOfRoute = false;

    btnContainer.appendChild(retryBTN);

    retryBTN.addEventListener("click", function(){
        window.location.reload();
    })

}




// Plans:
/*
 text leading up to main reactor puzzle
 Main reactor puzzle;
    -text input - HIDE A CLUE/Password leading up to the puzzle
    -text validation


loss/win

implement a timer the ticks down with every task, running out of time triggers a loss.
    -score/sanity tracking???

hint button at the top to give hints/instructions for the puzzles.
    -fulfills mouseover and mouseout listener + hidden div requirement



journal
    -journal requirement
*/
