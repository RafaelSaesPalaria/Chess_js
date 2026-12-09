import { Promotion_UI } from "../../res/ui/promotion_ui.js"
import { UI } from "../../res/ui/ui.js"
import { Canvas } from "../canvas.js"
import { Checkerboard } from "../checkerboard.js"
import { Level } from "../game.js"
import { Movset } from "./movset.js"

export class Path {
    constructor(blockX,blockY) {
        this.isHovering = false
        this.focusable = true
        this.blockX = blockX
        this.blockY = blockY
    }
    setHover(hover) {
        this.isHovering = hover
    }
    leftClick() {
        let owner = Checkerboard.paths.owner
        let p = Level.getPiece(owner.blockX,owner.blockY)
        p.hasMoved = true
        Level.erasePaths()

        if (this.type && this.type == "castling") {
            let rook = Level.getPiece(this.rookPos.blockX,this.rookPos.blockY)
            rook.blockX = this.rookX
            rook.blockY = this.rookY
        }

        // Knock piece
        if (Movset.hasEnemyThere(this.blockX,this.blockY).team != p.team) {
            Level.removePiece(this.blockX,this.blockY)
        }

        // If pawn Promote
        let piece = Level.getPiece(p.blockX,p.blockY)
        if (Level.getType(piece)=="pawn") {
            if (piece.team==0 && this.blockY==7 || (piece.team==1 && this.blockY==0)) {
                UI.add(new Promotion_UI(this.blockX,this.blockY,piece.team))
            }
        }
    
        

        p.blockX = this.blockX
        p.blockY = this.blockY
        Level.toggleTeam()
        p.update()
        Level.animate()
    }
    update() {
        this.draw()
    }
    draw() {
        let thickness = 3
        if (this.isHovering) {thickness = 5}
        Canvas.strokeObject(this,thickness)
    }
}