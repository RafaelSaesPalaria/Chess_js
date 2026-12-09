import { Movset } from "./movset.js"
import { Piece } from "./piece.js"

export class Rook extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"rook",blockX,blockY)
        this.hasMoved = false
    }
    availableMoves() {
        return {type:"line",lines : [[1,0],[0,-1],[0,1],[-1,0]]}
    }
}