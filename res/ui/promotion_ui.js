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
        this.buttons = []
        this.blockX = blockX
        this.blockY = blockY
        this.team   = team
        this.offset = ((Piece.size*6-20)/4)
        this.create_options("tower","bishop","queen","horse")
        Mouse.setFocus(this)
    }
    create_options(...options) {
        let teamName = (this.team===0) ? "white" : "black"
        for(let i = 0; i < options.length ; i++) {
            let b = new Button(
                20+Piece.size+(this.offset*i)
                ,Piece.size*2
                ,Piece.size
                ,Piece.size
                ,teamName+"_"+options[i],
                options[i],
                this.piece_option(options[i]))
            this.buttons.push(b)
        }
    }
    piece_option(option) {
        return () => {
            Level.removePiece(this.blockX,this.blockY)
            Level.createPiece({"type":option,"team":this.team,"blockX":this.blockX,"blockY":this.blockY})
            Level.removeUI(this)
            Mouse.setFocus(Checkerboard)
        }
    }
    update() {
        this.draw()
        this.buttons.forEach(b => b.update())
    }
    draw() {
        Canvas.drawRect(Piece.size,Piece.size,Piece.size*6,Piece.size*3,"lightgray")
        Canvas.write(Piece.size*3.5,Piece.size*1.5,"Choose","Black")
    }
}