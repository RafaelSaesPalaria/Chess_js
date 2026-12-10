import { Canvas } from "../../scripts/canvas.js"
import { Level } from "../../scripts/game.js"
import { Mouse } from "../../scripts/mouse.js"
import { Piece } from "../../scripts/pieces/piece.js"
import { Button } from "./button.js"
import { UI } from "./ui.js"

export class Gameover_UI extends UI {
    constructor(winner_team) {
        super()
        this.winner_team = winner_team
        this.buttons = []
        this.buttons.push(new Button(
            Piece.size*3.5,Piece.size*2,Piece.size*2,Piece.size,"black_pawn",
            "try again",() => {Level.restart()}))
        Mouse.setFocus(this)
    }
    draw() {
        let text  = " Team "+this.winner_team+" Won the game" 
        if (this.winner_team == -1) {text = "Drawn!"}
        Canvas.drawRect(Piece.size,Piece.size,Piece.size*6,Piece.size*3,"white")
        Canvas.write(Piece.size*3,Piece.size*1.5,text,"Black")
        
        this.buttons.forEach(b => {
            b.draw()
        })
    }
}