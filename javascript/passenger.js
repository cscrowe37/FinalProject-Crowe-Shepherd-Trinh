// passenger branch
import { playerSettings } from './game-state.js';
import { ShipRoom } from './game-state.js';

let room = new ShipRoom();
const JSONCurrentState = '';
const objCurrentState = {current_line:0,current_script:0,current_BG:"url('img/potentialBGs/Quarters.jpg')",current_buttons:{}};
let ghost = document.getElementById("ghost");
let nextBTN = document.getElementById("next");
let hasbag = false;
//dialog passenger trees
let script1 = new Array ("You've possessed a random passenger","What should you do to save this person?");
let path1 = new Array("You pickup the only bag you can find and put it on the bed","There is a code on the bag");
let path1P2 = new Array("You unlock the bag","There is nothing inside the bag","You wonder why someone would lock a bag with nothing in it","The ship hits some turbulance and the bag falls","The body reflexively drops down to catch the bag","you wonder again why someone would lock an empty bag");
let path2 = new Array("You sit on the bed","The people who know what they are doing will handle things","You stare out the window and contemplate","The body you inhabit has a life, wants, goals","As a ghost you can remember things the body does, but only when something triggers it","You look out the window and are sudenly messerized","The aurora, it must be what is causing the ship to crash");
let path2P2 = new Array("This body must have had a fasination with the cosmos","The lights of the aurora are quickly replaces with oranges and reds","blues and greens mix with the other colors, must be from some important ship parts","You are releived");
let path3 = new Array("You walk out the door","your eyes dart left then right","You see two signs, Whitch do you follow (one says Fire exit) (one says Escape Pods)");
let path3Fire = new Array("You Find a flight of stairs that go down","The stairs evetually lead to an escape door","It is very apparent that the door is used for a ground evacuation");
let path3Escape = new Array("You get inside the escape pod", "You set your bag down beside you and sigh","Wait, when did you get your bag?","Wait, why is no one else here?","You decide to dismiss your questions and pull the eject lever");
let path3EscapeP2 = new Array(" Your pod shoots off and deploys a parachute","You watch through the window as the main ship falls to the planet and explodes","After landing you realise the planet is barren");
//background element
let bg = document.getElementById("bg");
//choices element
const choices = document.createElement("div");
bg.appendChild(choices);

// buttons array
let btns = [];

//current script (path) and the current line
let scriptsArray = new Array(script1,path1,path1P2,path2,path2P2,path3,path3Fire,path3Escape,path3EscapeP2);
let current_script = scriptsArray[0];
let current_line = 0;


//////restart button
 let reloadBTN = document.createElement("button");
reloadBTN.innerHTML="Restart";
reloadBTN.id="reload";
reloadBTN.addEventListener("click",function(event){
    window.location.reload();
})
bg.appendChild(reloadBTN);

//starts up the passenger Route
export function startPassengerRoute(introElements) {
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
//bg.style.backgroundImage = "url('img/potentialBGs/Quarters.jpg')";//this is a comment becasue github hates me in perticual
room.moveRooms("quarters");

// write your branch code here:

// moves next button to bottom right side bottom 3rd
//nextBTN.style.position = "fixed";
//nextBTN.style.bottom = "30%";
//nextBTN.style.right = "40px";
//nextBTN.style.fontSize = "20px";


//makes pasenger text element
let passengerText = document.createElement("p");
passengerText.innerHTML = " ";
passengerText.id = "passenger-text";
passengerText.style.color = playerSettings.textColor;
bg.appendChild(passengerText);
nextScene(current_script[current_line]);
current_line++;






/// calls for next line to be shown and progresses to next line
// stops going to next line when script is at its end
nextBTN.addEventListener("click", function(event) {
    if (current_line < current_script.length){
    nextScene(current_script[current_line]);
    current_line ++;
    objCurrentState.current_line = current_line;
    }
    //calls the path buttons at the end of the passenger intro script
    else if (current_line == current_script.length && current_script == script1){
        addNewOption("Pack up","packbtn",1,path1Pack);
        addNewOption("Just wait","waitbtn",3,path2Wait);
        addNewOption("try to escape","escapebtn",5, path3escape,"url(img/potentialBGs/BaseCorridor.jpg)");
        current_line ++;
    }

    ////////////////////path1
    else if  (current_line == current_script.length && current_script == path1){
        current_script = path1P2;
        current_line = 0;
        nextScene(current_script[current_line]);
    }
    else if  (current_line == current_script.length && current_script == path1P2){
        //end game
        endGame();
    }

    ///////////////////path2
    else if (current_line == current_script.length && current_script == path2){
        current_script = path2P2;
        current_line = 0;
        nextScene(current_script[current_line]);
    }
    else if (current_line == current_script.length && current_script == path2P2){
    //end game
    endGame();
    }


    ////////////////////path3
    else if (current_line == current_script.length && current_script == path3){
        path3Choices();
        current_line++;
    }
    else if (current_line == current_script.length && current_script == path3Escape){
        //bg.style.backgroundImage = "url(img/potentialBGs/DesertNight.jpg)";
        current_script = path3EscapeP2;
        current_line = 0 ;
        nextScene(current_script[current_line],"url(img/potentialBGs/DesertNight.jpg)");
        current_line++;
    }
    else if (current_line == current_script.length && (current_script == path3EscapeP2 || current_script == path3Fire)){
        endGame();
    }



    
   
});


}

//changes text element
function Narration(line){
    let passengerText = document.getElementById('passenger-text');
    passengerText.innerHTML = line;
}

//updates line, updates background: keeps current background if none called, moves ghost if needed
//this needs to be updated to line holds previous value
function nextScene(line='',scene = '_'){
    //Narration
    Narration(line);
    //background
    if (scene != '_'){
        bg.style.backgroundImage = scene;
        //change background
    }
}

// end game and asked player to restart
function endGame(){
    Narration("Thank you for playing, try one of the other paths!");
    nextBTN.hidden = true;
    //reloadBTN.style.position = "fixed";
    //reloadBTN.style.right = "50%";
    //reloadBTN.style.bottom = "30%";
}

function hideChoices(){
    btns.forEach(el => {
        if (el) {
            el.hidden = true;
            el.style.display = "none";
        }
    })
}


//starts bag path and gives you the bag and highlights the bag when hovered over 
function path1Pack(){
    current_script = scriptsArray[1];
    current_line = 0;
    
    hideChoices();
    nextBTN.hidden = true;
    let bag = document.createElement("img");
    bag.src="img/bag-png-33923.png";
    bag.style.position = "fixed";
    bag.style.bottom = "20px";
    bag.style.left = "60%";
    bag.style.boxSizing = "70%";

    bag.addEventListener("mouseenter", function(){
        bag.style.filter = "brightness(200%)";
    });
    bag.addEventListener("mouseleave", function(){
        bag.style.filter = "brightness(100%)";
    });
    bag.addEventListener("click", function(){
        nextScene(current_script[current_line]);
        current_line++;
        hasbag = true;
        bag.hidden=true;
        nextBTN.hidden = false;
    })
    bg.appendChild(bag);

    
    
}
function path2Wait(){

    hideChoices();
}
function path3escape(){
    hideChoices();
    new Audio("sound/footsteps.mp3").play();
}
function path3Firestart(){
    
    hideChoices();
}
function path3EscapePodstart(){
    hideChoices();


}
//////////////////////////////////////////////////////
////////////////////path chosing buttons
function addNewOption(BTNname, BTNid, prompt, onClickAction,background='_') {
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
    //hide next btn
    nextBTN.hidden = true;

    newBTN.addEventListener("click", function (event) {
        current_script = scriptsArray[prompt]; // starts the new text prompt
        current_line = 0;
        nextScene(current_script[current_line],background);
        current_line++;
        newBTN.hidden = true;
        newBTN.style.display = "none";
        //unhides next button
        nextBTN.hidden = false;
        if (typeof onClickAction === "function") { // this check makes passing in a function **optional**
            onClickAction(); // runs function attached to the button
        }
    })
}





function path3Choices(){
    addNewOption("Stairs","stairs",6,path3Firestart);
    addNewOption("Escape pods","escapepods",7,path3EscapePodstart,"url(img/potentialBGs/Hangar.png)");
}
