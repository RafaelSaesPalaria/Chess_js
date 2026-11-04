import { Canvas } from "../../scripts/canvas.js"
import { Checkerboard } from "../../scripts/checkerboard.js"
import { Level } from "../../scripts/game.js"
import { Mouse } from "../../scripts/mouse.js"
import { Piece } from "../../scripts/pieces/piece.js"
import { Button } from "./button.js"
import { UI } from "./ui.js"

export class Promotion_UI extends UI{
    constructor(blockX,blockY,team) {
        super()
        this.blockX = blockX
        this.blockY = blockY
        this.team   = team

        this.offset = ((Piece.size*6-20)/4)
        this.create_options("tower","bishop","queen","horse")
        Mouse.stop = true
    }
    create_options(...options) {
        for(let i = 0; i < options.length ; i++) {
            let b = new Button(20+Piece.size+(this.offset*i),Piece.size*2,Piece.size,Piece.size,options[i],this.piece_option(options[i]))
            this.buttons.push(b)
        }
    }
    piece_option(option) {
        return () => {
            Checkerboard.removePiece(this.blockX,this.blockY)
            Level.createPiece({"type":option,"team":this.team,"blockX":this.blockX,"blockY":this.blockY})
            Level.removeUI(this)
            Mouse.stop = false
        }
    }
    draw() {
        Canvas.drawRect(Piece.size,Piece.size,Piece.size*6,Piece.size*3,"white")
        Canvas.write(Piece.size*3.5,Piece.size*1.5,"Choose","Black")

        this.buttons.forEach(b => {
            b.draw()
        })

        
    }
}