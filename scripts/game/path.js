import { Promotion_UI } from "../ui/promotion_ui.js"
import { UI } from "../ui/ui.js"
import { Canvas } from "../canvas.js"
import { Level } from "./game.js"
import { Piece } from "./pieces/piece.js"
import { Checkerboard } from "./checkerboard.js"

export class Path {
    static owner = {blockX:-1,blockY:-1}
    static list = []
    static setOwner(blockX,blockY) {
        Path.owner = {blockX,blockY}
    }
    static add(path) {
        Path.list.push(path)
    }
    static updateAll() {
        Path.list.forEach(path => path.update())
    }
    static erase() {
        Path.owner = {blockX:-1,blockY:-1}
        Path.list = []
    }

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
        let p = Piece.get(Path.owner.blockX,Path.owner.blockY)
        p.hasMoved = true
        Path.erase()

        if (this.type && this.type == "castling") {
            let rook = Piece.get(this.rookPos.blockX,this.rookPos.blockY)
            rook.blockX = this.rookX
            rook.blockY = this.rookY
        }

        // Knock piece
        if (Piece.hasEnemyThere(this.blockX,this.blockY).team != p.team) {
            Piece.remove(this.blockX,this.blockY)
        }

        // If pawn Promote
        let piece = Piece.get(p.blockX,p.blockY)
        if (Piece.get(piece)=="pawn") {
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
        let size = Piece.size
        let x = (this.blockX * size)+Checkerboard.pos.x
        let y = (this.blockY * size)+Checkerboard.pos.y
        if (this.isHovering) {thickness = 5}
        Canvas.strokeRect(x,y,size,size,thickness)
    }
}