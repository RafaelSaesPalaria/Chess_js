import { Canvas } from "./canvas.js";
import { Level } from "./game.js";
import { Piece } from "./pieces/piece.js";

export class Checkerboard {
    static elements = []
    static Pos = {x:0,y:0}
    static squareSize = [8,8]
    static sizeOfSquare = 1
    static colorScheme = ["darkgray","gray"]

    static resize() {
        let x = Math.min(Canvas.height,Canvas.width)
        Checkerboard.size = x
        this.sizeOfSquare = Math.floor(Checkerboard.size/this.squareSize[0])
        Piece.size = this.sizeOfSquare
    }
    static update() {
        Checkerboard.draw()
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