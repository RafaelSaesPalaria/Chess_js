import { Canvas } from "../canvas.js";
import { Checkerboard } from "../checkerboard.js";
import { Level } from "../game.js";
import { Movset } from "./movset.js";
import { Path } from "./path.js";

export class Piece {
    static size = 10;

    constructor(team,pieceName,blockX,blockY) {
        this.isHovering = false
        this.team = team
        this.blockX = blockX
        this.blockY = blockY
        this.piece_color = (team == 0 ? "white" : "black")
        this.imgsrc = this.piece_color+"_"+pieceName
    }
    update() {
        this.draw()
        this.focusable = (this.team == Level.currentlyTeam)

        if (this.isHovering) {
            this.drawHover(5)
        }
    }
    leftClick() {
        this.path()
    }
    setHover(hover) {
        this.isHovering = hover
    }
    path() {}
    availableMoves() {}
    defaultPath() {
        Checkerboard.paths = {owner:{"blockX":this.blockX,"blockY":this.blockY},availablePaths:[]}
        let moves = this.availableMoves()
        moves.forEach(move => {
            if (!Movset.isProtectingKing({blockX:this.blockX,blockY:this.blockY},move)||
            (Level.getType(Level.getPiece(this.blockX,this.blockY))=="king"&&!this.detectCheck(move.blockX,move.blockY))) {

                let p = new Path(move.blockX,move.blockY)
                p.focusable = true
                if (move.type && move.type=="castling") {
                    
                    p.type = "castling"
                    p.rookX = move.rookX
                    p.rookY = move.rookY
                    p.rookPos = move.rookPos
                }

                Checkerboard.paths.availablePaths.push(p)
            }
        })
    }
    drawHover(thickness) {
        Canvas.strokeObject(this,thickness)
    }
    draw () {
        Canvas.drawObject(this)
    }
}