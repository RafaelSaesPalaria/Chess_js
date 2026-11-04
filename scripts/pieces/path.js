import { Canvas } from "../canvas.js"
import { Piece } from "./piece.js"

export class Path {
    constructor(owner,blockX,blockY) {
        this.owner = owner
        this.blockX = blockX
        this.blockY = blockY
    }
    draw() {
        Canvas.strokeObject(this,5)
    }
}