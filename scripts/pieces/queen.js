import { Canvas } from "../canvas.js"
import { Checkerboard } from "../checkerboard.js"
import { Level } from "../game.js"
import { Movset } from "./movset.js"
import { Path } from "./path.js"
import { Piece } from "./piece.js"

export class Queen extends Piece {
    constructor(team,blockX,blockY) {
        super(team,blockX,blockY)
        this.imgsrc = this.piece_color+"_queen"
    }
    availableMoves() {
        let tower_left = Movset.line(this.blockX,this.blockY, 1,0,this.team)
        let tower_right= Movset.line(this.blockX,this.blockY,-1,0,this.team)
        let tower_down = Movset.line(this.blockX,this.blockY,0, 1,this.team)
        let tower_up=    Movset.line(this.blockX,this.blockY,0,-1,this.team)

        let bishop_left = Movset.line(this.blockX,this.blockY, 1, 1,this.team)
        let bishop_right= Movset.line(this.blockX,this.blockY, 1,-1,this.team)
        let bishop_down = Movset.line(this.blockX,this.blockY,-1, 1,this.team)
        let bishop_up=    Movset.line(this.blockX,this.blockY,-1,-1,this.team)

        return [...tower_down, ...tower_left, ...tower_right,
                ...tower_up, ...bishop_down, ...bishop_left, ...bishop_right, ...bishop_up]
    }
    path() {
        this.defaultPath()
    }
    draw () {
        Canvas.drawObject(this)
    }
}