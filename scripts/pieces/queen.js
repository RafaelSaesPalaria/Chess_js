import { Movset } from "./movset.js"
import { Piece } from "./piece.js"

export class Queen extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"queen",blockX,blockY)
    }
    availableMoves() {
        return {type:"line",lines:[
            [-1,-1],[-1,0],[-1,1],
            [ 0,-1],       [ 0,1],
            [ 1,-1],[ 1,0],[ 1,1]
        ]}
    }
}