import { Canvas } from "./canvas.js"
import { Checkerboard } from "./checkerboard.js"

import { Pawn } from "./pieces/pawn.js"
import { Horse } from "./pieces/horse.js"
import { Bishop } from "./pieces/bishop.js"
import { Tower } from "./pieces/tower.js"
import { King } from "./pieces/king.js"
import { Queen } from "./pieces/queen.js"
import { Mouse } from "./mouse.js"
import { Promotion_UI } from "../res/ui/promotion_ui.js"

export class Level {

    static TEAM_WHITE = 0
    static TEAM_BLACK = 1
    static uis = []
    static currentlyTeam = false
    static init() {
        Level.animate()
        Mouse.setFocus(Checkerboard)
        fetch("../res/initialPosition_test.json")
        .then(res => res.json().then(r => {
            Level.initialPosition(r)
            Level.animate()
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
        let classes = {Pawn, Bishop, Horse, Tower, King, Queen}
        let p = new classes[pieceName](...args)
        p.focusable = true
        //Checkerboard.pieces.push(p)
        Checkerboard.pieces.push(p)
    }

    static animate() {
        //requestAnimationFrame(Level.animate)
        Canvas.erase()
        Checkerboard.pieces.forEach(o => o.update())
        Checkerboard.paths.availablePaths.forEach(o => o.update())
        //Level.uis.forEach(u => u.update())
        /*
        Checkerboard.pieces.forEach(p => {
            p.update()

            if (p.team == (Level.currentlyTeam)&&                           // IF HOVERING OVER TEAM PIECE
                (Mouse.blockX === p.blockX && Mouse.blockY === p.blockY)) {
                    p.hoverF(2)

                    let blockX = Mouse.lastClickedBlock.blockX
                    let blockY = Mouse.lastClickedBlock.blockY
                    if (p.blockX === blockX && p.blockY === blockY) { // IF CLICKED ON THE BLOCK
                        p.hoverF(5)
                        p.path()
                    }
                }

        })

        Level.paths.forEach(path => {
            path.draw()
            let blockX = Mouse.lastClickedBlock.blockX
            let blockY = Mouse.lastClickedBlock.blockY
            if (blockX === path.blockX && blockY === path.blockY) {
                Level.pieces.forEach(p => {
                    
                    if (p.blockX === path.owner.blockX && p.blockY === path.owner.blockY) {
                        p.hasMoved = true
                        Level.paths = []

                        if (path.type && path.type == "castling") {
                            let tower = Level.getPiece(path.towerPos.blockX,path.towerPos.blockY)
                            tower.blockX = path.towerX
                            tower.blockY = path.towerY
                        }

                        // Knock piece
                        if (Level.hasPieceThere(path.blockX,path.blockY)) {
                            if (Level.getPiece(path.blockX,path.blockY).team != p.team) {
                                Level.removePiece(path.blockX,path.blockY)
                            }
                        }

                        // CHANGE TEAM
                        Level.toggleTeam()


                        p.blockX = path.blockX
                        p.blockY = path.blockY
                        Level.animate()
                    }
                })
            }
        })

        Level.uis.forEach(ui => {
            ui.update()
        })
        */
    }
}