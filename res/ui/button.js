import { Canvas } from "../../scripts/canvas.js"
import { Mouse } from "../../scripts/mouse.js"

export class Button {

    constructor(owner,x,y,w,h,color,text,f) {
        this.owner = owner
        this.x = x + owner.x
        this.y = y + owner.y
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
        if (Mouse.hasClicked(this.x,this.y,this.w,this.h)) {
            console.log("Faahg")
            this.on_click()
        }
        this.draw()
    }
    draw() {
        Canvas.drawRect(this.x,this.y,this.w,this.h,this.color)
        Canvas.write((this.x+15),(this.y+15),this.text,"black")
    }
}