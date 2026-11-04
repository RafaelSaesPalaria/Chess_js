import { Canvas } from "../canvas.js"
import { Checkerboard } from "../checkerboard.js"
import { Level } from "../game.js"
import { Movset } from "./movset.js"
import { Path } from "./path.js"
import { Piece } from "./piece.js"

export class Tower extends Piece {
    constructor(team,blockX,blockY) {
        super(team,blockX,blockY)
        this.imgsrc = this.piece_color+"_tower"
        this.hasMoved = false
    }
    availableMoves() {
        let left = Movset.line(this.blockX,this.blockY, 1,0,this.team)
        let right= Movset.line(this.blockX,this.blockY,-1,0,this.team)
        let down = Movset.line(this.blockX,this.blockY,0, 1,this.team)
        let up=    Movset.line(this.blockX,this.blockY,0,-1,this.team)

        return [...left, ...right, ...down, ...up]
    }
    path() {
        this.defaultPath()
    }
    draw () {
        Canvas.drawObject(this)
    }
}