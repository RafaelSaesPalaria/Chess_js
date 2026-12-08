import { Movset } from "./movset.js"
import { Piece } from "./piece.js"

export class Bishop extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"bishop",blockX,blockY)
    }
    availableMoves() {
        let lines = [[1,1],[1,-1],[-1,1],[-1,-1]]
        let availableMoves = []
        lines.forEach(([x,y]) => {
            availableMoves.push(...Movset.line(
                this.blockX,
                this.blockY,
                x,y,
                this.team
            ))})
        return availableMoves
    }
    path() {
        this.defaultPath()
    }
}