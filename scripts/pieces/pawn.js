import { Promotion_UI } from "../../res/ui/promotion_ui.js"
import { Canvas } from "../canvas.js"
import { Checkerboard } from "../checkerboard.js"
import { Level } from "../game.js"
import { Movset } from "./movset.js"
import { Path } from "./path.js"
import { Piece } from "./piece.js"

export class Pawn extends Piece {
    constructor(team,blockX,blockY) {
        super(team,blockX,blockY)
        this.hasMoved = false
        this.imgsrc = this.piece_color+"_pawn"
    }
    availableMoves() {
        let moves = []
        let dir = (this.team * 2) - 1;
            moves.push({blockX:this.blockX+1, blockY:this.blockY+(-dir)})
            moves.push({blockX:this.blockX-1, blockY:this.blockY+(-dir)})
            moves.push({blockX:this.blockX, blockY:this.blockY+(-dir)})
            moves.push({blockX:this.blockX, blockY:this.blockY+(2*-dir)})
        return moves
    }
    path() {
        Checkerboard.paths = {owner:{blockX:this.blockX,blockY:this.blockY},avaliablePaths:[]}
        let owner = {"blockX":this.blockX,"blockY":this.blockY}

        let dir = (this.team * 2) - 1;

        let p1 = new Path(owner,this.blockX,this.blockY+(1*-dir))
        let p2 = new Path(owner,this.blockX,this.blockY+(2*-dir))

        Checkerboard.paths.avaliablePaths.push(p1)
        Checkerboard.paths.avaliablePaths.push(p2)
        // WALK FORWARD
        if(!Movset.isProtectingKing({blockX:this.blockX,blockY:this.blockY},{blockX:this.blockX, blockY:this.blockY+(1*-dir)})) {
            if (!Level.hasPieceThere(this.blockX, this.blockY+(1*-dir))) {
                Checkerboard.paths.avaliablePaths.push(p1)
                if (!this.hasMoved) {
                    if(!Movset.isProtectingKing({blockX:this.blockX,blockY:this.blockY},{blockX:this.blockX, blockY:this.blockY+(2*-dir)})) {
                        if (!Level.hasPieceThere(this.blockX, this.blockY+(2*-dir))) {
                            Checkerboard.paths.avaliablePaths.push(p2)
                        }
                    }
                }
            }
        }

        // ATTACK VERTICALLY
        if(!Movset.isProtectingKing({blockX:this.blockX,blockY:this.blockY},{blockX:this.blockX+1,blockY: this.blockY+(-dir)})) {
            if (this.checkAttackDiagonal(this.blockX+1,this.blockY+(-dir),this.team)) {
                let pv = new Path(owner,this.blockX+1,this.blockY+(-dir))
                Checkerboard.paths.avaliablePaths.push(pv)
            }
        }
        if(!Movset.isProtectingKing(this.blockX-1, this.blockY+(-dir))) {
            if (this.checkAttackDiagonal(this.blockX-1,this.blockY+(-dir),this.team)) {
                let pv = new Path(owner,this.blockX-1,this.blockY+(-dir))
                Checkerboard.paths.avaliablePaths.push(pv)
            }
        }

        // PROMOTION
        if (dir==-1 && this.blockY==7 || (dir==1 && this.blockY==0)) {
            Level.uis.push(new Promotion_UI(this.blockX,this.blockY,this.team))
        } 
        
    }
    checkAttackDiagonal(x,y,team) {
        return (Level.hasPieceThere(x,y) && Level.canOccupy(x,y,team))
    }
    draw () {
        Canvas.drawObject(this)
    }
}