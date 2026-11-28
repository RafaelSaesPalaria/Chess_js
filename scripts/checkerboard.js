import { Canvas } from "./canvas.js";
import { Level } from "./game.js";
import { Mouse } from "./mouse.js";
import { Piece } from "./pieces/piece.js";

export class Checkerboard {
    static pieces = []
    static paths = {owner:{blockX:0,blockY:0},availablePaths:[]}
    static Pos = {x:0,y:0}
    static squareSize = [8,8]
    static sizeOfSquare = 1
    static colorScheme = ["darkgray","gray"]

    static resize() {
        let x = Math.min(Canvas.height,Canvas.width)
        Checkerboard.size = x
        this.sizeOfSquare = Math.floor(Checkerboard.size/this.squareSize[0])
        Piece.size = this.sizeOfSquare
        Level.animate()
    }
    static update(e) {
        let objs = [...this.pieces,...Checkerboard.paths.availablePaths]

        objs.forEach(o => {
            if (!o.focusable) return
            let y = o.blockY*Checkerboard.sizeOfSquare
            let x = o.blockX*Checkerboard.sizeOfSquare
            if (Mouse.isHovering(x,y,Piece.size,Piece.size)) {
                o.setHover(true)
                if (Mouse.hasClicked(x,y,Piece.size,Piece.size)) {
                    o.leftClick()
                }
            } else {
                o.setHover(false)
            }
        });
        Checkerboard.draw()
        Level.animate()
    }
    static draw() {
        for (let x = 0 ; x < Checkerboard.squareSize[0]; x++) {
            for (let y = 0; y < Checkerboard.squareSize[1]; y++) {

                let squareColor = Checkerboard.colorScheme[(x+y)%2]
                Canvas.drawRect(
                    x*this.sizeOfSquare,
                    y*this.sizeOfSquare,
                    this.sizeOfSquare,
                    this.sizeOfSquare,
                    squareColor)

            }
        }
    }
}