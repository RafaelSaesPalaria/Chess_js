import { Checkerboard } from "../checkerboard.js"
import { Movset } from "./movset.js"
import { Piece } from "./piece.js"

export class King extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"king",blockX,blockY)
        this.hasMoved = false
    }
    availableMoves() {
        let around = Movset.around(this.blockX,this.blockY,1,this.team)
        let castling   = Movset.castling(this)
        let moves = [...around, ...castling]
        //if (this.detectCheck(this.blockX,this.blockY)) {Movset.movesToProtectKing(this.team)}
        return {type:"move",moves:[...moves]}
    }
    detectCheck(x,y) {
        return Piece.list.some(piece => {
            if (piece.team !== this.team) {
                let moves = piece.availableMoves();
                return this.getMoves(moves).some(move => move.blockX === x && move.blockY === y);
            }
        return false;
        });
    }
}