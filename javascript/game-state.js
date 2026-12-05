// classess for storing the game state
// class for storing the current room w/ method to moved rooms (change background)


 export class ShipRoom {
    constructor(name = "base", background = "url('img/potentialBGs/Base.png')")
    {
        this.name = name;
        this.background = background;
    }

    moveRooms(roomName)
    {
        this.name = roomName;

        let bg = document.getElementById("bg");

        if (roomName == "base"){
            bg.style.backgroundImage = "url('img/potentialBGs/Base.png')"
        }
        else if (roomName == "hangar"){
            bg.style.backgroundImage = "url('img/potentialBGs/Hangar.png')"
        }
        else if (roomName == "corridor"){
            bg.style.backgroundImage = "url('img/potentialBGs/corridor.png')"
        }
        else if (roomName == "engine-red"){
            bg.style.backgroundImage = "url('img/potentialBGs/Engine room redder.png')"
        }
        else if (roomName == "engine-blue"){
            bg.style.backgroundImage = "url('img/potentialBGs/Engine room basic.png')"
        }
        else if (roomName == "quarters"){
            bg.style.backgroundImage = "url('img/potentialBGs/Quarters.jpg')"
        }
    }
}
