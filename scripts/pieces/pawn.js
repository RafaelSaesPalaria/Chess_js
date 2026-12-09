import { Piece } from "./piece.js"

export class Pawn extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"pawn",blockX,blockY)
        this.hasMoved = false
    }
    availableMoves() {
        let dir = (this.team * 2) - 1;
        let squares = []
        if (!this.hasMoved &&
            !Piece.hasPieceThere(this.blockX,this.blockY-dir) &&
            !Piece.hasPieceThere(this.blockX,this.blockY+2*-dir)) {squares.push([0,2*-dir])}
        if (!Piece.hasPieceThere(this.blockX,this.blockY-dir)) {squares.push([0,-dir])}
        if (Piece.hasEnemyThere(this.blockX+1,this.blockY-dir,this.team)) {squares.push([1,-dir])}
        if (Piece.hasEnemyThere(this.blockX-1,this.blockY-dir,this.team)) {squares.push([-1,-dir])}

        return {type:"square",squares:squares}
    }
    checkAttackDiagonal(x,y,team) {
        return (Piece.hasPieceThere(x,y) && Piece.canOccupy(x,y,team))
    }
}