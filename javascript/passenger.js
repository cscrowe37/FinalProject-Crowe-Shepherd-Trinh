// passenger branch


let ghost = document.getElementById("ghost");
let nextBTN = document.getElementById("next");
//dialog passenger trees
let script1 = new Array ("You've possessed a random passenger","What should you do to save this person?");
let path1 = new Array("You pickup the only bag you can find and put it on the bed","There is a code on the bag");
let path1P2 = new Array("You unlock the bag","There is nothing inside the bag","You wonder why someone would lock a bag with nothing in it","The ship hits some turbulance and the bag falls","The body reflexively drops down to catch the bag","you wonder again why someone would lock an empty bag");
let path2 = new Array("You sit on the bed","The people who know what they are doing will handle things","You stare out the window and contemplate","The body you inhabit has a life, wants, goals","As a ghost you can remember things the body does, but only when something triggers it","You look out the window and are sudenly messerized","The aurora, it must be what is causing the ship to crash");
let path2P2 = new Array("This body must have had a fasination with the cosmos","The lights of the aurora are quickly replaces with oranges and reds","blues and greens mix with the other colors, must be from some important ship parts","You are releived");
let path3 = new Array("You sprint out the door","your eyes dart left then right","You see two signs, Whitch do you follow (one says Fire exit) (one says Escape Pods)");
let path3Fire = new Array("You Find a flight of stairs that go down","The stairs evetually lead to an escape door","It is very apparent that the door is used for a ground evacuation");
let path3Escape = new Array("You get inside the escape pod", "You set your bag down beside you and sigh","Wait, when did you get your bag?","Wait, why is no one else here?","You decide to dismiss your questions and pull the eject lever", " Your pod shoots off and deploys a parachute","You watch through the window as the main ship falls to the planet and explodes","After landing you realise the planet is barren",);
//background element
let bg = document.getElementById("bg");

//current script (path) and the current line
let scriptsArray = new Array(script1,path1,path2,path3);
let current_script = scriptsArray[0];
let current_line = 0;

//starts up the passenger Route
export function startPassengerRoute(introElements) {
    // hide intro elements
    introElements.forEach(el => {
        if (el) {
            el.hidden = true;
            el.style.display = "none";
        }
    })
    let reloadBTN = document.createElement("button");
    reloadBTN.innerHTML="restart";
    reloadBTN.id="reload";
    reloadBTN.addEventListener("click",function(event){
        window.location.reload();
    })
    bg.appendChild(reloadBTN);



// change background
bg.style.backgroundImage = "url('img/potentialBGs/Quarters.jpg')";//this is a comment becasue github hates me in perticual

// write your branch code here:

// moves next button to bottom right side bottom 3rd
nextBTN.style.position = "fixed";
nextBTN.style.bottom = "30%";
nextBTN.style.right = "40px";
nextBTN.style.fontSize = "20px";


//makes pasenger text element
let passengerText = document.createElement("p");
passengerText.innerHTML = " ";
passengerText.id = "passenger-text";
bg.appendChild(passengerText);
nextScene(current_script[current_line]);
current_line++;






/// calls for next line to be shown and progresses to next line
// stops going to next line when script is at its end
nextBTN.addEventListener("click", function(event) {
    if (current_line < current_script.length){
    nextScene(current_script[current_line]);
    current_line ++;
    }
    //calls the path buttons at the end of the passenger intro script
    else if (current_line == current_script.length && current_script == script1){
        pathButtons();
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
    }

    ///////////////////path2
    else if (current_line == current_script.length && current_script == path2){
        current_script = path2P2;
        current_line = 0;
        nextScene(current_script[current_line]);
    }
    else if (current_line == current_script.length && current_script == path2P2){
    //end game
    }


    ////////////////////path3
    else if (current_line == current_script.length && current_script == path3){
        current_script = path3Fire;
        current_line = 0;
        nextScene(current_script[current_line]);
    }
    else if (current_line == current_script.length && current_script == path3P2){
    //end game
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
        //change background
    }
}

//////////////////////////////////////////////////////
////////////////////path chosing buttons
function pathButtons(){

    let pathBNT1 = document.createElement("button");
    pathBNT1.innerHTML = "Pack your bags";
    pathBNT1.id = "Path1";

    let pathBNT2 = document.createElement("button");
    pathBNT2.innerHTML = "Just wait";
    pathBNT2.id = "Path2";

    let pathBNT3 = document.createElement("button");
    pathBNT3.innerHTML = "Try to escape";
    pathBNT3.id = "Path3";

    let pathBTNs = [];
    bg.appendChild(pathBNT1);
    bg.appendChild(pathBNT2);
    bg.appendChild(pathBNT3);
    pathBTNs.push(pathBNT1);
    pathBTNs.push(pathBNT2);
    pathBTNs.push(pathBNT3);

    pathBNT1.addEventListener("click", function(event) {
            //switch current script to path1, reset current_line
            console.log('Pack your bags');
            current_script = scriptsArray[1];
            current_line = 0;
            //hide buttons
            hidePathButtons();
            nextScene(current_script[current_line]);

        });
    pathBNT2.addEventListener("click", function(event) {
            //switch current script to path2, reset current_line
            console.log('Just wait');
            current_script = scriptsArray[2];
            current_line = 0;
            //hide buttons
            hidePathButtons();
            nextScene(current_script[current_line]);
        });
    pathBNT3.addEventListener("click", function(event) {
            //switch current script to path3, reset current_line
            console.log('Try to escape');
            current_script = scriptsArray[3];
            current_line = 0;
            //hide buttons
            hidePathButtons();
            nextScene(current_script[current_line]);
        });
    //function to hide path buttons. is called in each path button
    function hidePathButtons(){
        pathBTNs.forEach(el => {
        if (el) {
            el.hidden = true;
            el.style.display = "none";
        }})}
    







}





