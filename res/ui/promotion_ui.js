import { Canvas } from "../../scripts/canvas.js"
import { Checkerboard } from "../../scripts/checkerboard.js"
import { Level } from "../../scripts/game.js"
import { Mouse } from "../../scripts/mouse.js"
import { Piece } from "../../scripts/pieces/piece.js"
import { ImageButton } from "./image_button.js"
import { UI } from "./ui.js"

export class Promotion_UI extends UI{
    constructor(blockX,blockY,team) {
        super()
        this.buttons = []
        this.blockX = blockX
        this.blockY = blockY
        this.x = 100
        this.y = 150
        this.w = 465
        this.h = 200
        this.team   = team
        this.offset = ((Piece.size*6-20)/4)
        this.create_options("rook","bishop","queen","knight")
        Mouse.setFocus(this)
    }
    create_options(...options) {
        let teamName = (this.team==0) ? "white" : "black"
        for(let i = 0; i < options.length ; i++) {
            let b = new ImageButton(this,
                20+0+(this.offset*i)
                ,50
                ,Piece.size
                ,Piece.size
                ,teamName+"_"+options[i],
                options[i],
                this.piece_option(options[i]))
            this.buttons.push(b)
            console.log(b)
        }
    }
    piece_option(option) {
        return () => {
            Piece.remove(this.blockX,this.blockY)
            Level.loadPiece({"type":option,"team":this.team,"blockX":this.blockX,"blockY":this.blockY})
            UI.remove(this)
            Mouse.setFocus(Checkerboard)
        }
    }
    draw() {
        Canvas.drawRect(this.x,this.y,this.w,this.h,"lightgray")
        Canvas.write(this.x+200,this.y+40,"Choose","Black")
    }
}