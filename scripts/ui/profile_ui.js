import { Canvas } from "../canvas.js"
import { Checkerboard } from "../game/checkerboard.js"
import { Level } from "../game/game.js"
import { Pawn } from "../game/pieces/pawn.js"
import { UIHover } from "./ui_hover.js"

export class Profile_UI extends UIHover {
    constructor() {
        super()
        this.x = 0
        this.y = 0
        this.h = 102
        this.w = 1
        this.piece = new Pawn(0,0,0)
        this.buttons = []
    }
    update() {
        super.update()
        this.w = Checkerboard.w
    }
    draw() {
        // MOSTRA O BLOCO E A PEÇA MEXIDA EX: Peão no F5
        // MOSTRA O TIME ATUAL
        Canvas.drawRect(this.x,this.y,this.w,this.h,"gray")
        Canvas.strokeRect(this.x,this.y,this.w,this.h,2,"black")
        
        this.piece.setTeam(Level.currentlyTeam)
        Canvas.drawImage(this.x,this.y,50,50,this.piece.imgsrc)
        Canvas.write(this.x+50,this.y+50," Currently team","black")
        
    }
}