import { Canvas } from "../../scripts/canvas.js"
import { Mouse } from "../../scripts/mouse.js"

export class Button {

    constructor(owner,x,y,w,h,color,text,f) {
        this.owner = owner
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.text = text
        this.color = color
        this.f = f
    }
    on_click() {
        this.f()
    }
    update() {
        let x = this.x + this.owner.x
        let y = this.y + this.owner.y

        if (Mouse.hasClicked(x,y,this.w,this.h)) {
            this.on_click()
        }
        this.draw()
    }
    draw() {
        let x = this.x + this.owner.x
        let y = this.y + this.owner.y
        Canvas.drawRect(x,y,this.w,this.h,this.color)
        Canvas.write((x+this.w*1.5),(y+this.h*0.8),this.text,"black")
    }
}