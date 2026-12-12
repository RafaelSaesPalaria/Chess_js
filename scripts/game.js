import { Canvas } from "./canvas.js"
import { Checkerboard } from "./checkerboard.js"

import { Mouse } from "./mouse.js"
import { UI } from "../res/ui/ui.js"
import { Path } from "./pieces/path.js"
import { Piece } from "./pieces/piece.js"
import { Pawn } from "./pieces/pawn.js"
import { Bishop } from "./pieces/bishop.js"
import { Knight } from "./pieces/knight.js"
import { Rook } from "./pieces/rook.js"
import { King } from "./pieces/king.js"
import { Queen } from "./pieces/queen.js"
import { Movset } from "./pieces/movset.js"
import { Debug } from "./debug/debugMode.js"
import { Gameover_UI } from "../res/ui/gameover_ui.js"
import { Promotion_UI } from "../res/ui/promotion_ui.js"

export class Level {

    static TEAM_WHITE = 0
    static TEAM_BLACK = 1
    static currentlyTeam = false

    static initialPositionURL = "./res/initialPosition.json"
    static initialPositionTestURL = "./res/initialPosition_test.json"

    static initialPosURL = Debug.getActive()&&!Debug.getInitialTestPos() ? Level.initialPositionURL : Level.initialPositionTestURL

    static init() {
        Mouse.setFocus(Checkerboard)
        
        fetch(new URL(this.initialPosURL, window.location.href).href)
        .then(res => res.json().then(r => {
            Level.initialPosition(r)
            Mouse.focus.update()
        }))
    }

    static restart() {
        Level.currentlyTeam = Level.TEAM_WHITE
        Piece.removeAll()
        UI.removeAll()
        Level.init()
    }
    static initialPosition(pos) {
        pos.forEach(piece => {
            Level.loadPiece(piece)
        });
    }

    static loadPiece(piece) {
        let pieceName = piece.type.charAt(0).toUpperCase() + piece.type.slice(1).toLowerCase();
        let args = [piece.team,piece.blockX,piece.blockY]
        let classes = {Pawn, Bishop, Knight, Rook, King, Queen}
        let p = new classes[pieceName](...args)
        p.focusable = true
        Piece.add(p)
    }

    static toggleTeam() {
        Movset.movesToProtectKing(Level.currentlyTeam)
        
        if (Debug.getActive()&&!Debug.getToggleTeam()) return
        Level.currentlyTeam = !Level.currentlyTeam
    }

    static animate() {
        Canvas.erase()
        Piece.updateAll()
        Path.updateAll()
    }
}