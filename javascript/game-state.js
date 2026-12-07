// classess for storing the game state
// class for storing the current room w/ method to moved rooms (change background)


let bg = document.getElementById("bg");


export class ShipRoom {
    constructor(name = "base", background = "url('img/potentialBGs/Base.png')") {
        this.name = name;
        this.background = background;
    }

    moveRooms(roomName) {
        this.name = roomName;


        if (roomName == "base") {
            bg.style.backgroundImage = "url('img/potentialBGs/Base.png')"
        }
        else if (roomName == "hangar") {
            bg.style.backgroundImage = "url('img/potentialBGs/Hangar.png')"
        }
        else if (roomName == "corridor") {
            bg.style.backgroundImage = "url('img/potentialBGs/corridor.png')"
        }
        else if (roomName == "engine-red") {
            bg.style.backgroundImage = "url('img/potentialBGs/Engine room redder.png')"
        }
        else if (roomName == "engine-blue") {
            bg.style.backgroundImage = "url('img/potentialBGs/Engine room basic.png')"
        }
        else if (roomName == "quarters") {
            bg.style.backgroundImage = "url('img/potentialBGs/Quarters.jpg')"
        }
        else if (roomName == "bridge"){
            bg.style.backgroundImage = "url('img/potentialBGs/Bridge.jpg')"
        }
    }
}

export class PlayerSettings {
    constructor(name = "Ghost", textColor = "#ffffff"){
        this.name = name;
        this.textColor = textColor;
    }

    saveSettings(){
        let json = JSON.stringify(this);
        document.cookie = "playerSettings=" + json + "; max-age=86400; path=/";
    }

    loadSettings(){
        try {
            let cookies = document.cookie.split("; ");
            let settingCookie = cookies.find(row => row.startsWith("playerSettings="));

            if (!settingCookie){
                throw new Error("No settings cookie saved yet.");
            }

            let value = settingCookie.split("=")[1];
            let savedData = JSON.parse(value);

            this.name = savedData.name;
            this.textColor = savedData.textColor;
        }
        catch (error){
            console.warn("error caught: " + error.message);
        }
    }
}

export let playerSettings = new PlayerSettings();

window.playerSettings = playerSettings;