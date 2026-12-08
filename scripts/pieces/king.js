import { Checkerboard } from "../checkerboard.js"
import { Movset } from "./movset.js"
import { Piece } from "./piece.js"

export class King extends Piece {
    constructor(team,blockX,blockY) {
        super(team,"king",blockX,blockY)
        this.hasMoved = false
    }
    availableMoves() {
        let moves = Movset.around(this.blockX,this.blockY,1,this.team)
        let mov   = Movset.castling(this)
        return [...moves, ...mov]
    }
    detectCheck(x,y) {
        return Checkerboard.pieces.some(piece => {
            if (piece.team !== this.team) {
                let moves = piece.availableMoves();
                return moves.some(move => move.blockX === x && move.blockY === y);
            }
        return false;
        });
    }
    path() {
        Movset.movesToProtectKing(this.team) // check for gameover
        this.defaultPath()
    }
}