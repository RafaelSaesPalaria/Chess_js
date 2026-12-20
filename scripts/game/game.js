import { Canvas } from "../canvas.js"
import { Checkerboard } from "./checkerboard.js"

import { Mouse } from "../mouse.js"
import { UI } from "../ui/ui.js"
import { Path } from "./path.js"
import { Piece } from "./pieces/piece.js"
import { Pawn } from "./pieces/pawn.js"
import { Bishop } from "./pieces/bishop.js"
import { Knight } from "./pieces/knight.js"
import { Rook } from "./pieces/rook.js"
import { King } from "./pieces/king.js"
import { Queen } from "./pieces/queen.js"
import { Movset } from "./movset.js"
import { Debug } from "./debug_mode.js"
import { Profile_UI } from "../ui/profile_ui.js"
import { Promotion_UI } from "../ui/promotion_ui.js"
import { Gameover_UI } from "../ui/gameover_ui.js"

export class Level {

    static TEAM_WHITE = 0
    static TEAM_BLACK = 1
    static currentlyTeam = false

    static initialPositionURL = "./res/initialPosition.json"
    static initialPositionTestURL = "./res/initialPosition_test.json"

    static init() {
        Mouse.setFocus(Checkerboard)
        let initialPosURL = (Debug.getActive()&&!Debug.getInitialTestPos()) ? Level.initialPositionURL : Level.initialPositionTestURL
        
        fetch(new URL(initialPosURL, window.location.href).href)
        .then(res => res.json().then(r => {
            Level.initialPosition(r)
            Mouse.focus.update()
            Mouse.addHoverListener(new Profile_UI())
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

    static createPiece(pieceName,team,blockX,blockY) {
        pieceName = pieceName.charAt(0).toUpperCase()+ pieceName.slice(1)
        let args = [team,blockX,blockY]
        let classes = {Pawn, Bishop, Knight, Rook, King, Queen}
        let p = new classes[pieceName](...args)
        p.focusable = true
        Piece.add(p)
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
        Piece.updateAll()
        Path.updateAll()
    }
}