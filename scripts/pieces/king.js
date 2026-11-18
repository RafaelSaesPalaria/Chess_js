import { Canvas } from "../canvas.js"
import { Checkerboard } from "../checkerboard.js"
import { Level } from "../game.js"
import { Movset } from "./movset.js"
import { Path } from "./path.js"
import { Piece } from "./piece.js"

export class King extends Piece {
    constructor(team,blockX,blockY) {
        super(team,blockX,blockY)
        this.hasMoved = false
        this.imgsrc = this.piece_color+"_king"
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
    draw () {
        Canvas.drawObject(this)
    }
}