// for handling all the intro code



import { startCaptainRoute } from './captain.js';
import { startPassengerRoute } from './passenger.js';
import { startMaintenanceRoute } from './maintenance-worker.js';
import { playerSettings } from './game-state.js';


let possessBTN = document.getElementById("story-button-1");
let bg = document.getElementById("bg");
let nextBTN = document.getElementById("next");

let introElements = [];

introElements.push(document.getElementById("title"));
introElements.push(document.getElementById("para1"));
introElements.push(document.getElementById("para2"));
introElements.push(document.getElementById("para3"));

playerSettings.loadSettings();

document.getElementById("para1").style.color = playerSettings.textColor;
document.getElementById("para2").style.color = playerSettings.textColor;
document.getElementById("para3").style.color = playerSettings.textColor;
//hides next button on start screen to lesson conffusion
nextBTN.hidden = true;

if (playerSettings.name === "Ghost") {
    playerSettingsSetup();

}

function playerSettingsSetup() {
    let settingsBG = document.createElement("div");
    settingsBG.style.cssText = "position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.85); display: flex; justify-content: center; align-items: center; z-index: 1000;";

    let settingsBox = document.createElement("div");
    settingsBox.style.cssText = "background: #1e293b; border: 2px solid #38bdf8; padding: 30px; border-radius: 8px; color: white; text-align: center; max-width: 400px;";

    let settingsTitle = document.createElement("h2");
    settingsTitle.innerHTML = "Settings";
    settingsBox.appendChild(settingsTitle);

    let instructions = document.createElement("p");
    instructions.innerHTML = "Enter a name and choose a text color: \n (WARNING: this cannot be changed later)";
    settingsBox.appendChild(instructions);

    let nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.value = "Ghost";
    nameInput.style.cssText = "padding: 8px; font-size: 16px; margin: 10px 0; border-radius: 4px; border: 1px solid #64748b; background: #0f172a; color: white; width: 80%; text-align: center;";
    settingsBox.appendChild(nameInput);

    let colorSelect = document.createElement("select");
    colorSelect.style.cssText = "display: block; margin: 10px auto; padding: 8px; font-size: 16px; border-radius: 4px; background: #0f172a; color: white; border: 1px solid #64748b;";

    let opt1 = document.createElement("option");
    opt1.value = "#ffffff";
    opt1.innerHTML = "White";
    colorSelect.appendChild(opt1);
    let opt2 = document.createElement("option");
    opt2.value = "#92e7ff";
    opt2.innerHTML = "Light Blue";
    colorSelect.appendChild(opt2);
    let opt3 = document.createElement("option");
    opt3.value = "#b4fa98";
    opt3.innerHTML = "Light Green";
    colorSelect.appendChild(opt3);

    settingsBox.appendChild(colorSelect);

    let submitBTN = document.createElement("button");
    submitBTN.innerHTML = "Save & Begin";
    submitBTN.style.cssText = "display: block; margin: 20px auto 0 auto; padding: 10px 20px; font-size: 16px; background: #22c55e; color: white; border: none; border-radius: 4px; cursor: pointer;";
    settingsBox.appendChild(submitBTN);

    settingsBG.appendChild(settingsBox);
    bg.appendChild(settingsBG);

    submitBTN.addEventListener("click", function () {
        playerSettings.name = nameInput.value;
        playerSettings.textColor = colorSelect.value;

        playerSettings.saveSettings();
        //making text color for first time through
        document.getElementById("para1").style.color = playerSettings.textColor;
        document.getElementById("para2").style.color = playerSettings.textColor;
        document.getElementById("para3").style.color = playerSettings.textColor;
        settingsBG.remove();
    })


}


possessBTN.addEventListener("click", function (event) {
    event.preventDefault();
    possessBTN.hidden = true;
    possessBTN.style.display = "none";


    let possessBTNcontainer = document.createElement("div");
    possessBTNcontainer.id = "pos-btn-cont";
    bg.appendChild(possessBTNcontainer);


    let maintenance_worker = document.createElement("button");
    maintenance_worker.innerHTML = "Maintenance Worker";
    maintenance_worker.id = "maintenance-worker-btn";

    let passenger = document.createElement("button");
    passenger.innerHTML = "Passenger";
    passenger.id = "passenger-btn";

    let captain = document.createElement("button");
    captain.innerHTML = "Captain";
    captain.id = "captain-btn";
    introElements.push(captain);
    introElements.push(passenger);
    introElements.push(maintenance_worker);


    possessBTNcontainer.appendChild(captain);
    possessBTNcontainer.appendChild(passenger);
    possessBTNcontainer.appendChild(maintenance_worker);

    captain.addEventListener("click", function (event) {
        startCaptainRoute(introElements);
    });

    passenger.addEventListener("click", function (event) {
        startPassengerRoute(introElements);
    });

    maintenance_worker.addEventListener("click", function (event) {
        startMaintenanceRoute(introElements);
    });
});