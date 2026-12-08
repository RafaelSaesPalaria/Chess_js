import { Movset } from "./movset.js"
import { Piece } from "./piece.js"

export class Rook extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"rook",blockX,blockY)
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
}