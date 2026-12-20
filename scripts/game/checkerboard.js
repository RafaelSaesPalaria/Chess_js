import { Canvas } from "../canvas.js";
import { Level } from "./game.js";
import { Mouse } from "../mouse.js";
import { Path } from "./path.js";
import { Piece } from "./pieces/piece.js";

export class Checkerboard {
    static pos = {x:0,y:100}
    static w = 1
    static h = 1
    static squareSize = [8,8]
    static sizeOfSquare = 1
    static colorScheme = ["darkgray","gray"]

    static resize() {
        let availableHeight = Canvas.height - Checkerboard.pos.y
        let availableWidth = Canvas.width - Checkerboard.pos.x
        let min = Math.min(availableHeight,availableWidth)
        Checkerboard.size = min
        this.sizeOfSquare = Math.floor(Checkerboard.size/this.squareSize[0])
        Piece.size = this.sizeOfSquare
        Checkerboard.w =  this.sizeOfSquare*Checkerboard.squareSize[0]
        Checkerboard.h =  this.sizeOfSquare*Checkerboard.squareSize[1]
        Checkerboard.draw()
        Level.animate()

    }
    static update(e) {
        let objs = [...Piece.list,...Path.list]

        objs.forEach(o => {
            if (!o.focusable) return
            let y = (o.blockY*Checkerboard.sizeOfSquare)+Checkerboard.pos.y
            let x = (o.blockX*Checkerboard.sizeOfSquare)+Checkerboard.pos.x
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
        Canvas.drawRect(
            this.pos.x,
            this.pos.y,
            Checkerboard.w,
            Checkerboard.h,
            Checkerboard.colorScheme[0]
        )
        for (let y = 0; y < Checkerboard.squareSize[1]; y+=1) {
            for (let x = (y%2==0 ? 1 : 0) ; x < Checkerboard.squareSize[0]; x+=2) {

                let squareColor = Checkerboard.colorScheme[1]
                Canvas.drawRect(
                    x*this.sizeOfSquare+this.pos.x,
                    y*this.sizeOfSquare+this.pos.y,
                    this.sizeOfSquare,
                    this.sizeOfSquare,
                    squareColor)

            }
        }
        Canvas.strokeRect(this.pos.x,this.pos.y,Checkerboard.w,Checkerboard.h,2,"black")
    }
}