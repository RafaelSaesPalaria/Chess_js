import { Canvas } from "../canvas.js"
import { Checkerboard } from "../checkerboard.js"
import { Level } from "../game.js"
import { Movset } from "./movset.js"
import { Path } from "./path.js"
import { Piece } from "./piece.js"

export class Horse extends Piece {
    constructor(team,blockX,blockY) {
        super(team,blockX,blockY)
        this.imgsrc = this.piece_color+"_horse"
    }
    availableMoves() {
        let moves = []
        let test_paths = []

        for (let i = -2; i <= 2 ; i++) {
            if (i==0) continue
            let i2 = (Math.abs(i)%2==0) ? 1 : 2
            test_paths.push({blockX:this.blockX+i,blockY:this.blockY+i2})
            test_paths.push({blockX:this.blockX+i,blockY:this.blockY-i2})
        }

        test_paths.forEach(path => {
            if (Level.canOccupy(path.blockX,path.blockY,this.team)) {
                moves.push(path)
            }
        })
        return moves
    }
    path() {
        this.defaultPath()
               
    }
    draw () {
        Canvas.drawObject(this)
    }
}