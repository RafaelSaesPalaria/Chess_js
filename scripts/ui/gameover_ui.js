import { Canvas } from "../../scripts/canvas.js"
import { Level } from "../game/game.js"
import { Mouse } from "../../scripts/mouse.js"
import { Piece } from "../game/pieces/piece.js"
import { ImageButton } from "./components/image_button.js"
import { UI } from "./ui.js"
import { Text } from "./components/text.js"

export class Gameover_UI extends UI {
    constructor(winner_team) {
        super()
        this.winner_team = winner_team
        let winner_color = winner_team == "black" ? "white" : "black"

        this.x = 100
        this.y = 100
        this.h = 150
        this.w = 400
        let b = new ImageButton(this,
            175,40,Piece.size,Piece.size,winner_color+"_pawn",() => {Level.restart()})
        b.objects.push(new Text(this,"Try again!",165,140))
        this.objects.push(b)

        let text  = " Team "+this.winner_team+" won the game" 
        if (this.winner_team == -1) {text = "Stalemate!"}

        this.objects.push(new Text(this,text,160,30))
        Mouse.setFocus(this)
    }
    draw() {   
        Canvas.drawRect(this.x,this.y,this.w,this.h,"white")
    }
}