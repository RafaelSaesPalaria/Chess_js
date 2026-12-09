import { Movset } from "./movset.js"
import { Piece } from "./piece.js"

export class Bishop extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"bishop",blockX,blockY)
    }
    availableMoves() {
        return {type:"line",lines:[[1,1],[1,-1],[-1,1],[-1,-1]]}
    }
}