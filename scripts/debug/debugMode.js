import { Gameover_UI } from "../../res/ui/gameover_ui.js";
import { UI } from "../../res/ui/ui.js";
import { Checkerboard } from "../checkerboard.js";
import { Level } from "../game.js";
import { Mouse } from "../mouse.js";

export class Debug {
    static active = true;
    static teamMode = true;
    static toggleTeam = false;
    static initialPositionTest = false;

    static promote(x,y) {
        //UI.add(new Promotion_UI(0,1,0))
    }
    static forceGameover() { //  MUST ADD OPTION TO CHOOSE TEAM OR TO WITHDRAWN
        //let uii = new Gameover_UI(-1)
        //UI.add(uii)
        //console.log("Forcing GameOver")
        Level.restart()
        Checkerboard.update()
        //uii.update()
    }

    static getActive() {
        return Debug.active
    }

    static getTeamMode() {
        return Debug.teamMode
    }

    static getToggleTeam() {
        return Debug.toggleTeam
    }

    static getInitialTestPos() {
        return Debug.initialPositionTest
    }

    static show() {
        console.log("\n\n\n")
        console.log("Active: "+Debug.getActive())
        console.log("Team mode: "+Debug.getTeamMode())
        console.log("Toggle team: "+Debug.getToggleTeam())
        console.log("Test Pos: "+Debug.getInitialTestPos())
    }
}