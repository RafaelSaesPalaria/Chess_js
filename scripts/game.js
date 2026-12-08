import { Canvas } from "./canvas.js"
import { Checkerboard } from "./checkerboard.js"

import { Pawn } from "./pieces/pawn.js"
import { Knight } from "./pieces/knight.js"
import { Bishop } from "./pieces/bishop.js"
import { Rook } from "./pieces/rook.js"
import { King } from "./pieces/king.js"
import { Queen } from "./pieces/queen.js"
import { Mouse } from "./mouse.js"

export class Level {

    static TEAM_WHITE = 0
    static TEAM_BLACK = 1
    static uis = []
    static currentlyTeam = false
    static init() {
        Mouse.setFocus(Checkerboard)
        fetch("../res/initialPosition_test.json")
        .then(res => res.json().then(r => {
            Level.initialPosition(r)
            Mouse.focus.update()
        }))
    }

    static restart() {
        Level.currentlyTeam = Level.TEAM_WHITE
        Checkerboard.pieces = []
        Level.uis = []
        Level.init()
    }
    static initialPosition(pos) {
        pos.forEach(piece => {
            Level.createPiece(piece)
        });
    }

    static toggleTeam() {
        Level.currentlyTeam = !Level.currentlyTeam
    }
    static removeUI(uii) {
        this.uis = this.uis.filter(ui => ui!= uii)
    }

    static getType(piece) {
        return (piece.constructor.name).toLowerCase()
    }
    static getPiece(blockX, blockY) {
        return Checkerboard.pieces.find(piece =>
            piece.blockX === blockX &&
            piece.blockY === blockY
        )
    }
    static erasePaths() {
        Checkerboard.paths = {owner:{blockX:0,blockY:0},availablePaths:[]}
    }
    static hasPieceThere(blockX, blockY) {
        return Checkerboard.pieces.some(piece => 
            piece.blockX === blockX &&
            piece.blockY === blockY
        )
    }
    static canOccupy(blockX, blockY,team) {
        let piece = (Level.getPiece(blockX,blockY))
        return (!piece || piece.team != team)
    }
    static removePiece(blockX, blockY) {
        Checkerboard.pieces = Checkerboard.pieces.filter(piece => !(piece.blockX===blockX && piece.blockY===blockY))
    }

    static createPiece(piece) {
        let pieceName = piece.type.charAt(0).toUpperCase() + piece.type.slice(1).toLowerCase();
        let args = [piece.team,piece.blockX,piece.blockY]
        let classes = {Pawn, Bishop, Knight, Rook, King, Queen}
        let p = new classes[pieceName](...args)
        p.focusable = true
        Checkerboard.pieces.push(p)
    }

    static animate() {
        Canvas.erase()
        Checkerboard.pieces.forEach(o => o.update())
        Checkerboard.paths.availablePaths.forEach(o => o.update())
    }
}