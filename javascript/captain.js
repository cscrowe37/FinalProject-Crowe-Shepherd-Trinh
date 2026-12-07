import { playerSettings } from "./game-state.js";
import { ShipRoom } from "./game-state.js";

let room = new ShipRoom();

export function startCaptainRoute(introElements) {
    const background = document.getElementById("bg");
    const nextButton = document.getElementById("next");
    const puzzle = document.getElementById("override-puzzle");
    const codeInput = document.getElementById("override-code");
    const overrideCode = "2047";

    for (const element of introElements) {
        if (element) {
            element.style.display = "none";
        }
    }

    //show next button
    nextButton.hidden = false;
    //background.style.backgroundImage = "url('img/potentialBGs/Bridge.jpg')";
    room.moveRooms("bridge");

    const storyText = document.createElement("p");
    storyText.id = "captain-text";
    const feedback = document.createElement("p");
    const choices = document.createElement("div");
    choices.id = "captain-choices";

    storyText.style.color = playerSettings.textColor;
    feedback.style.color = playerSettings.textColor;
    choices.style.color = playerSettings.textColor;

    const storyImage = document.createElement("img");
    storyImage.id = "story-image";

    const imageHint = document.createElement("div");
    imageHint.id = "story-image-hint";
    imageHint.hidden = true;

    storyImage.addEventListener("mouseover", function () {
        imageHint.hidden = false;
    });

    storyImage.addEventListener("mouseout", function () {
        imageHint.hidden = true;
    });

    background.appendChild(storyImage);
    background.appendChild(imageHint);
    background.appendChild(storyText);
    background.appendChild(puzzle);
    background.appendChild(feedback);
    background.appendChild(choices);

    changeStoryImage(
        "Bridge.jpg",
        "Spaceship bridge",
        "The navigation logs might help."
    );
    showScene("You wake up on the bridge as the captain.", showCaptainChoices);

    function changeStoryImage(fileName, description, hint) {
        storyImage.src = "img/potentialBGs/" + fileName;
        storyImage.alt = description;
        imageHint.textContent = hint;
        imageHint.hidden = true;
    }

    function showScene(text, nextAction) {
        storyText.textContent = text;
        feedback.textContent = "";
        choices.textContent = "";
        imageHint.hidden = true;
        puzzle.hidden = true;
        puzzle.style.display = "none";

        nextButton.onclick = null;
        nextButton.style.display = "none";

        if (nextAction) {
            nextButton.textContent = "Next";
            nextButton.hidden = false;
            nextButton.style.display = "inline-block";
            nextButton.onclick = nextAction;
        }
    }

    function addChoice(label, action) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = label;
        button.addEventListener("click", action);
        choices.appendChild(button);
    }

    function showCaptainChoices() {
        showScene("What should you do first?");
        addChoice("Try to steer the ship", steerShip);
        addChoice("Call engineering", callEngineering);
        addChoice("Check the navigation logs", checkLogs);
    }

    function steerShip() {
        showScene("The steering display points right. Which way do you turn?");

        addChoice("Turn left", function () {
            feedback.textContent = "Check the arrow and try again.";
        });

        addChoice("Turn right", function () {
            showScene("The controls respond too slowly.", showCrashEnding);
        });
    }

    function callEngineering() {
        showScene("Engineering reports a power failure.", showPowerPuzzle);
    }

    function showPowerPuzzle() {
        showScene("Switch A is offline. Switch B is ready. Pick a switch.");

        addChoice("Switch A", function () {
            feedback.textContent = "Switch A is offline. Try again.";
        });

        addChoice("Switch B", function () {
            showScene("Backup power comes on too late.", showCrashEnding);
        });
    }

    function checkLogs() {
        changeStoryImage(
            "Server Room.jpg",
            "Spaceship server room",
            "Look for the emergency override code in the log."
        );
        showScene("You find a record of the last autopilot update.", showCode);
    }

    function showCode() {
        showScene("Emergency override code: " + overrideCode, showOverridePuzzle);
    }

    function showOverridePuzzle() {
        showScene("Enter the four-digit code from the navigation log.");
        puzzle.hidden = false;
        puzzle.style.display = "block";
        codeInput.value = "";

        addChoice("Submit code", checkOverrideCode);
        addChoice("View the code again", showCode);
        codeInput.focus();
    }

    function checkOverrideCode() {
        const answer = codeInput.value;
        const fourDigits = /^[0-9]{4}$/;

        if (!fourDigits.test(answer)) {
            feedback.textContent = "Enter exactly four digits.";
        } else if (answer === overrideCode) {
            showEnding("WIN: You regain control and save the ship.");
        } else {
            feedback.textContent = "Wrong code. Check the log and try again.";
        }
    }

    function showCrashEnding() {
        showEnding("LOSE: The ship crashes.");
    }

    function showEnding(text) {
        showScene(text);
        addChoice("Play again", function () {
            window.location.reload();
        });
    }
}