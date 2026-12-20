import { Mouse } from "../mouse.js";
import { Create_Piece_UI } from "../ui/debugMode/create_piece_ui.js";
import { UI } from "../ui/ui.js";
import { UIHover } from "../ui/ui_hover.js";
import { Checkerboard } from "./checkerboard.js";
import { Level } from "./game.js";
import { Path } from "./path.js";

export class Debug {
    static active = true;
    static teamMode = true;
    static toggleTeam = true;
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

    static createPiece() {
        Mouse.addHoverListener(new Create_Piece_UI())
    }

    static loadInitialPos() {

    }

    static saveInitialPos() {
    }

    static toggleCurrentlyTeam() {
        Path.erase()
        Level.toggleTeam()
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
}