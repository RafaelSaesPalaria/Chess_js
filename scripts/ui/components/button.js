import { Canvas } from "../../canvas.js"
import { Mouse } from "../../mouse.js"

export class Button {

    constructor(owner,x,y,w,h,color,f) {
        this.owner = owner
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.objects = []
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
        this.objects.forEach(obj => obj.update())
        this.draw()
    }
    draw() {
        let x = this.x + this.owner.x
        let y = this.y + this.owner.y
        Canvas.drawRect(x,y,this.w,this.h,this.color)
        Canvas.strokeRect(x,y,this.w,this.h,1,"black")
    }
}