import { Canvas } from "../../scripts/canvas.js"
import { Mouse } from "../../scripts/mouse.js"
import { Piece } from "../../scripts/pieces/piece.js"

export class Button {

    constructor(x,y,w,h,imgsrc,text,f) {
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.text = text
        this.imgsrc = imgsrc
        this.f = f
    }
    on_click() {
        this.f()
    }
    update() {
        if (Mouse.hasClicked(this.x,this.y,this.w,this.h)) {
            this.on_click()
        }
        this.draw()
    }
    draw() {
        Canvas.drawObject(this)
        Canvas.drawRect(this.x,this.y,Piece.size,Piece.size,"purple")
        Canvas.drawImage(this.x,this.y,this.w,this.h,this.imgsrc)
        Canvas.write((this.x+0.10),(this.y*1.6),this.text,"black")
    }
}