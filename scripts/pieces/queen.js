import { Movset } from "./movset.js"
import { Piece } from "./piece.js"

export class Queen extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"queen",blockX,blockY)
    }
    availableMoves() {
        let lines = [
            [-1,-1],[-1,0],[-1,1],
            [ 0,-1],       [ 0,1],
            [ 1,-1],[ 1,0],[ 1,1]
        ]
        let availableMoves = []
        lines.forEach(([x,y]) => {
            availableMoves.push(...Movset.line(this.blockX,this.blockY,x,y,this.team
            ))})
        return availableMoves
    }
    path() {
        this.defaultPath()
    }
}