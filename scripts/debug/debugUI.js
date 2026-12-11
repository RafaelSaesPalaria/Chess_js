import { Button } from "../../res/ui/button.js";
import { UI } from "../../res/ui/ui.js";
import { Canvas } from "../canvas.js";

export class DebugUI extends UI {
    constructor () {
        super()
        this.x = 100
        this.y = 200
        this.h = 300
        this.w = 400
        this.color = "gray"
        this.buttons = []
        this.create_Buttons()
        UI.add(this)
    }
    create_Buttons() {
        this.buttons.push(new Button(1,1,1,1,"black_pawn","Active Debug Mode",()=>{}))
        this.buttons.push(new Button(1,1,1,1,"black_pawn","Active Toggle Teams",()=>{}))
        this.buttons.push(new Button(1,1,1,1,"black_pawn","Active Team Mode",()=>{}))
        this.buttons.push(new Button(1,1,1,1,"black_pawn","Active Initial Postion Test",()=>{}))
        this.buttons.push(new Button(1,1,1,1,"black_pawn","Change Currently Team",()=>{}))

        this.buttons.push(new Button(1,1,1,1,"black_pawn","Keep Position",()=>{}))
        this.buttons.push(new Button(1,1,1,1,"black_pawn","Create Piece",()=>{}))
        this.buttons.push(new Button(1,1,1,1,"black_pawn","Edit Piece",()=>{}))
        this.buttons.push(new Button(1,1,1,1,"black_pawn","Remove Piece",()=>{}))
    }
    draw() {
        Canvas.drawRect(this.x,this.y,this.w,this.h,this.color)
    }
}