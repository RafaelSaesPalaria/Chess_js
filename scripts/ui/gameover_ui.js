import { Canvas } from "../../scripts/canvas.js"
import { Level } from "../game/game.js"
import { Mouse } from "../../scripts/mouse.js"
import { Piece } from "../game/pieces/piece.js"
import { ImageButton } from "./components/image_button.js"
import { UI } from "./ui.js"

export class Gameover_UI extends UI {
    constructor(winner_team) {
        super()
        this.winner_team = winner_team
        this.x = 100
        this.y = 100
        this.h = 150
        this.w = 400
        this.buttons = []
        this.buttons.push(new ImageButton(this,
            175,40,Piece.size,Piece.size,"black_pawn",
            "try again",() => {Level.restart()}))
        Mouse.setFocus(this)
    }
    update() {
        super.update()
    }
    draw() {
        let text  = " Team "+this.winner_team+" Won the game" 
        if (this.winner_team == -1) {text = "Drawn!"}
        Canvas.drawRect(this.x,this.y,this.w,this.h,"white")
        Canvas.write(Piece.size*3,Piece.size*1.5,text,"Black")
        
        this.buttons.forEach(b => {
            b.draw()
        })
    }
}