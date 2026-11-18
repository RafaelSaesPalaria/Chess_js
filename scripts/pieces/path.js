import { Canvas } from "../canvas.js"
import { Checkerboard } from "../checkerboard.js"
import { Level } from "../game.js"
import { Piece } from "./piece.js"

export class Path {
    constructor(blockX,blockY) {
        this.isHovering = false
        this.focusable = true
        this.type = "path"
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
            let tower = Level.getPiece(this.towerPos.blockX,this.towerPos.blockY)
            tower.blockX = this.towerX
            tower.blockY = this.towerY
        }

        // Knock piece
        if (Level.hasPieceThere(this.blockX,this.blockY)) {
            console.log("There's a piece in ",this.blockX,this.blockY)
            if (Level.getPiece(this.blockX,this.blockY).team != p.team) {
                console.log("Removing",Level.getPiece(this.blockX,this.blockY))
                Level.removePiece(this.blockX,this.blockY)
            }
        }

        // CHANGE TEAM
        Level.toggleTeam()


        p.blockX = this.blockX
        p.blockY = this.blockY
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