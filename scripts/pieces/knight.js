import { Level } from "../game.js"
import { Piece } from "./piece.js"

export class Knight extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"knight",blockX,blockY)
    }
    availableMoves() {
        return {type:"square",squares:[
            [-2,1],[-2,-1],[1,-2],[1,2],[-1,2],[-1,-2],[2,1],[2,-1]
        ]}
    }
}