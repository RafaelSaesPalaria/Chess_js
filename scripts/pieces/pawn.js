import { Level } from "../game.js"
import { Movset } from "./movset.js"
import { Piece } from "./piece.js"

export class Pawn extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"pawn",blockX,blockY)
        this.hasMoved = false
    }
    availableMoves() {
        let dir = (this.team * 2) - 1;
        let squares = []
        if (!this.hasMoved) {squares.push([0,2*-dir])}
        if (!Level.hasPieceThere(this.blockX,this.blockY-dir)) {squares.push([0,-dir])}
        if (Movset.hasEnemyThere(this.blockX+1,this.blockY-dir,this.team)) {squares.push([1,-dir])}
        if (Movset.hasEnemyThere(this.blockX-1,this.blockY-dir,this.team)) {squares.push([-1,-dir])}

        return {type:"square",squares:squares}
    }
    checkAttackDiagonal(x,y,team) {
        return (Level.hasPieceThere(x,y) && Level.canOccupy(x,y,team))
    }
}